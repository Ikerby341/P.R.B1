import { Linea, DatosMetro } from '../types.js';

export class MetroModel {
    private lineas: Linea[];
    private conexiones: Map<string, Set<string>>;
    private conexionesEncontradas: string[] = [];

    constructor(datos: DatosMetro) {
        this.lineas = datos.linies;
        this.conexiones = new Map();
        this.calcularConexiones();
    }

    private calcularConexiones() {
        const estacionLineas = new Map<string, Set<string>>();

        this.lineas.forEach(linea => {
            linea.estacions.forEach(estacion => {
                if (!estacionLineas.has(estacion)) {
                    estacionLineas.set(estacion, new Set());
                }
                estacionLineas.get(estacion)!.add(linea.nom);
            });
        });

        estacionLineas.forEach((lineas, estacion) => {
            if (lineas.size > 1) {
                this.conexiones.set(estacion, lineas);
                const mensaje = `Connexió en ${estacion}: ${Array.from(lineas).join(', ')}`;
                this.conexionesEncontradas.push(mensaje);
            }
        });
    }

    getLineas(): Linea[] {
        return this.lineas;
    }

    getConexionesEncontradas(): string[] {
        return this.conexionesEncontradas;
    }

    getEstacionesPorLinea(linea: string): { estacion: string, conexiones: string[] }[] | null {
        const l = this.lineas.find(l => l.nom === linea);
        if (!l) {
            return null;
        }

        return l.estacions.map(estacion => {
            const lineasEnEstacion = Array.from(this.getLineasPorEstacion(estacion)).sort();
            const conexiones = lineasEnEstacion.filter(nombreLinea => nombreLinea !== linea);
            return {
                estacion,
                conexiones
            };
        });
    }

    buscarEstacion(parcial: string): { estacion: string, lineas: string[], conexiones: string[] }[] {
        const results: { estacion: string, lineas: string[], conexiones: string[] }[] = [];
        const lowerParcial = parcial.toLowerCase();

        this.lineas.forEach(linea => {
            linea.estacions.forEach(estacion => {
                if (estacion.toLowerCase().includes(lowerParcial)) {
                    const lineasEstacion = Array.from(this.getLineasPorEstacion(estacion));
                    const conexiones = this.conexiones.has(estacion) ? Array.from(this.conexiones.get(estacion)!) : [];
                    results.push({
                        estacion: estacion,
                        lineas: lineasEstacion,
                        conexiones: conexiones
                    });
                }
            });
        });

        return results.filter((v, i, a) => a.findIndex(r => r.estacion === v.estacion) === i);
    }

    private getLineasPorEstacion(estacion: string): Set<string> {
        const lineas = new Set<string>();
        this.lineas.forEach(linea => {
            if (linea.estacions.includes(estacion)) {
                lineas.add(linea.nom);
            }
        });
        return lineas;
    }

    getConexiones(linea?: string): string[] {
        const conexiones: string[] = [];
        this.conexiones.forEach((lineas, estacion) => {
            if (!linea || lineas.has(linea)) {
                const sortedLineas = Array.from(lineas).sort();
                conexiones.push(`${sortedLineas.join(' - ')} - ${estacion}`);
            }
        });
        return conexiones;
    }

    calcularRuta(estacion1: string, estacion2: string): { lineas1: string[], lineas2: string[], transbordos: number, estacionesTransbordo?: string[] } | null {
        const lineas1 = Array.from(this.getLineasPorEstacion(estacion1));
        const lineas2 = Array.from(this.getLineasPorEstacion(estacion2));

        if (lineas1.length === 0 || lineas2.length === 0) {
            return null;
        }

        const comunes = lineas1.filter(l => lineas2.includes(l));
        if (comunes.length > 0) {
            return { lineas1, lineas2, transbordos: 0 };
        }

        const transbordos: string[] = [];
        this.conexiones.forEach((lineas, estacion) => {
            if (lineas1.some(l => lineas.has(l)) && lineas2.some(l => lineas.has(l))) {
                transbordos.push(estacion);
            }
        });

        if (transbordos.length > 0) {
            return { lineas1, lineas2, transbordos: 1, estacionesTransbordo: transbordos };
        }

        return { lineas1, lineas2, transbordos: 2, estacionesTransbordo: transbordos };
    }
}