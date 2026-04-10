import { MetroModel } from '../models/MetroModel.js';
import { MetroView } from '../views/MetroView.js';
import { L } from '../data/linies.js';

export class MetroController {
    private model: MetroModel;
    private view: MetroView;

    constructor() {
        this.model = new MetroModel(L);
        this.view = new MetroView();
        this.mostrarConexionesIniciales();
        this.bindEvents();
    }

    private mostrarConexionesIniciales() {
        const conexiones = this.model.getConexionesEncontradas();
        this.view.mostrarMensajeBienvenida(conexiones);
    }

    private bindEvents() {
        const btnBuscarLinea = document.getElementById('btn-buscar-linea')! as HTMLButtonElement;
        const selectOrden = document.getElementById('select-orden')! as HTMLSelectElement;
        const btnBuscarEstacion = document.getElementById('btn-buscar-estacion')! as HTMLButtonElement;
        const btnBuscarConexiones = document.getElementById('btn-buscar-conexiones')! as HTMLButtonElement;
        const btnBuscarRuta = document.getElementById('btn-buscar-ruta')! as HTMLButtonElement;

        btnBuscarLinea.addEventListener('click', () => this.BuscarLinea());
        selectOrden.addEventListener('change', () => this.actualizarOrdenLinea());
        btnBuscarEstacion.addEventListener('click', () => this.BuscarEstacion());
        btnBuscarConexiones.addEventListener('click', () => this.BuscarConexiones());
        btnBuscarRuta.addEventListener('click', () => this.BuscarRuta());
    }

    private actualizarOrdenLinea() {
        const linea = (document.getElementById('input-linea') as HTMLInputElement).value.trim().toUpperCase();
        if (!linea) {
            return;
        }
        this.BuscarLinea();
    }

    private BuscarLinea() {
        const linea = (document.getElementById('input-linea') as HTMLInputElement).value.trim().toUpperCase();
        const orden = (document.getElementById('select-orden') as HTMLSelectElement).value;

        if (!linea) {
            this.view.showError('Introdueix el nom de la línia (L1-L5)');
            return;
        }

        const estaciones = this.model.getEstacionesPorLinea(linea);
        if (!estaciones) {
            this.view.showError(`La línia ${linea} no existeix`);
            return;
        }

        const naturalOrder = estaciones.slice();
        let lista = naturalOrder;

        if (orden === 'alfabetic') {
            lista = naturalOrder.slice().sort((a, b) => {
                return a.estacion.localeCompare(b.estacion, 'ca', { sensitivity: 'base' });
            });
        } else if (orden === 'invers') {
            lista = naturalOrder.slice().reverse();
        }

        this.view.EstacionesLinea(lista);
    }

    private BuscarEstacion() {
        const parcial = (document.getElementById('input-estacion') as HTMLInputElement).value.trim();
        if (!parcial) {
            this.view.showError('Introdueix el nom de l\'estació');
            return;
        }

        const results = this.model.buscarEstacion(parcial);
        if (results.length === 0) {
            this.view.showError('Estació no encontrada');
        } else {
            this.view.EstacionSearch(results);
        }
    }

    private BuscarConexiones() {
        const linea = (document.getElementById('input-linea-conexiones') as HTMLInputElement).value.trim().toUpperCase();
        
        const conexiones = this.model.getConexiones(linea || undefined);
        if (conexiones.length === 0) {
            this.view.showError('No hay connexions para mostrar');
        } else {
            this.view.Conexiones(conexiones);
        }
    }

    private BuscarRuta() {
        const est1 = (document.getElementById('input-estacion-origen') as HTMLInputElement).value.trim();
        const est2 = (document.getElementById('input-estacion-destino') as HTMLInputElement).value.trim();

        if (!est1 || !est2) {
            this.view.showError('Introdueix les dues estacions');
            return;
        }

        const result = this.model.calcularRuta(est1, est2);
        if (!result) {
            this.view.showError('Una o ambdues estacions no existeixen');
        } else {
            this.view.Ruta(result);
        }
    }
}