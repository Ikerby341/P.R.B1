import { MetroModel } from '../models/MetroModel.js';
import { MetroView } from '../views/MetroView.js';
import { L } from '../data/linies.js';
export class MetroController {
    constructor() {
        this.model = new MetroModel(L);
        this.view = new MetroView();
        this.mostrarConexionesIniciales();
        this.bindEvents();
    }
    mostrarConexionesIniciales() {
        const conexiones = this.model.getConexionesEncontradas();
        this.view.mostrarMensajeBienvenida(conexiones);
    }
    bindEvents() {
        document.getElementById('btn-buscar-linea').addEventListener('click', () => this.BuscarLinea());
        document.getElementById('select-orden').addEventListener('change', () => this.actualizarOrdenLinea());
        document.getElementById('btn-buscar-estacion').addEventListener('click', () => this.BuscarEstacion());
        document.getElementById('btn-buscar-conexiones').addEventListener('click', () => this.BuscarConexiones());
        document.getElementById('btn-buscar-ruta').addEventListener('click', () => this.BuscarRuta());
    }
    actualizarOrdenLinea() {
        const linea = document.getElementById('input-linea').value.trim().toUpperCase();
        if (!linea) {
            return;
        }
        this.BuscarLinea();
    }
    BuscarLinea() {
        const linea = document.getElementById('input-linea').value.trim().toUpperCase();
        const orden = document.getElementById('select-orden').value;
        if (!linea) {
            this.view.showError('Introdueix el nom de la línia (L1-L5)');
            return;
        }
        const estaciones = this.model.getEstacionesPorLinea(linea);
        if (!estaciones) {
            this.view.showError(`La línia ${linea} no existeix`);
            return;
        }
        const naturalOrder = [...estaciones];
        let lista = naturalOrder;
        if (orden === 'alfabetic') {
            lista = [...naturalOrder].sort((a, b) => a.estacion.localeCompare(b.estacion, 'ca', { sensitivity: 'base' }));
        }
        else if (orden === 'invers') {
            lista = [...naturalOrder].reverse();
        }
        this.view.EstacionesLinea(lista);
    }
    BuscarEstacion() {
        const parcial = document.getElementById('input-estacion').value.trim();
        if (!parcial) {
            this.view.showError('Introdueix el nom de l\'estació');
            return;
        }
        const results = this.model.buscarEstacion(parcial);
        if (results.length === 0) {
            this.view.showError('Estació no encontrada');
        }
        else {
            this.view.EstacionSearch(results);
        }
    }
    BuscarConexiones() {
        const linea = document.getElementById('input-linea-conexiones').value.trim().toUpperCase();
        const conexiones = this.model.getConexiones(linea || undefined);
        if (conexiones.length === 0) {
            this.view.showError('No hay connexions para mostrar');
        }
        else {
            this.view.Conexiones(conexiones);
        }
    }
    BuscarRuta() {
        const est1 = document.getElementById('input-estacion-origen').value.trim();
        const est2 = document.getElementById('input-estacion-destino').value.trim();
        if (!est1 || !est2) {
            this.view.showError('Introdueix les dues estacions');
            return;
        }
        const result = this.model.calcularRuta(est1, est2);
        if (!result) {
            this.view.showError('Una o ambdues estacions no existeixen');
        }
        else {
            this.view.Ruta(result);
        }
    }
}
