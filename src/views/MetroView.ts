export class MetroView {
    constructor() {}

    mostrarMensajeBienvenida(conexiones: string[]) {
        console.log('=== Connexions trobades al iniciar ===');
        conexiones.forEach(c => console.log(c));
    }

    EstacionesLinea(estaciones: { estacion: string, conexiones: string[] }[]) {
        const output = document.getElementById('output-linea')!;
        if (estaciones.length === 0) {
            output.innerHTML = '<p>No s\'han trobat estacions.</p>';
            return;
        }
        output.innerHTML = `<ul>${estaciones.map(e => {
            const conexionText = e.conexiones.length > 0 ? ` <span class="conexion">(Connexió amb ${e.conexiones.join(', ')})</span>` : '';
            return `<li><strong>${e.estacion}</strong>${conexionText}</li>`;
        }).join('')}</ul>`;
    }

    EstacionSearch(results: { estacion: string, lineas: string[], conexiones: string[] }[]) {
        const output = document.getElementById('output-estacion')!;
        if (results.length === 0) {
            output.innerHTML = '<p>No s\'han trobat estacions.</p>';
            return;
        }
        output.innerHTML = `<ul>${results.map(r => `<li><strong>${r.estacion}</strong> - Línies: ${r.lineas.join(', ')}${r.conexiones.length > 0 ? ` - Connexions: ${r.conexiones.join(', ')}` : ''}</li>`).join('')}</ul>`;
    }

    Conexiones(conexiones: string[]) {
        const output = document.getElementById('output-conexiones')!;
        if (conexiones.length === 0) {
            output.innerHTML = '<p>No hi ha connexions.</p>';
            return;
        }
        output.innerHTML = `<ul>${conexiones.map(c => `<li>${c}</li>`).join('')}</ul>`;
    }

    Ruta(result: { lineas1: string[], lineas2: string[], transbordos: number, estacionesTransbordo?: string[] }) {
        const output = document.getElementById('output-ruta')!;
        let mensaje = `<p><strong>Estació origen</strong> en línies: ${result.lineas1.join(', ')}<br>`;
        mensaje += `<strong>Estació destí</strong> en línies: ${result.lineas2.join(', ')}<br>`;
        
        if (result.transbordos === 0) {
            mensaje += '<strong style="color: green;">No es necessita transbordo</strong> (mateixa línia).';
        } else if (result.transbordos === 1) {
            mensaje += `<strong style="color: orange;">Es necessita 1 transbordo</strong> en: ${result.estacionesTransbordo!.join(', ')}`;
        } else {
            mensaje += '<strong style="color: red;">Es necessiten més d\'1 transbordo</strong>.';
        }
        mensaje += '</p>';
        output.innerHTML = mensaje;
    }

    showError(message: string) {
        alert(message);
    }
}