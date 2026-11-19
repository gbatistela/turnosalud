export interface Turno {
    id:number;
    usuarioId: number;
    profesionalId: number;
    fecha: string;
    horaInicio: string;
    horaFin: string;
    estado: string;
    motivo: string;
}