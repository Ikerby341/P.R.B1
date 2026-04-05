export interface Linea {
    nom: string;
    estacions: string[];
}

export interface DatosMetro {
    linies: Linea[];
}