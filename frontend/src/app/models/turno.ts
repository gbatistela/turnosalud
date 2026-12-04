export interface Turno {
    id:number;
    paciente_id: number;
    profesional_id: number;
    fecha: string;
    hora_inicio: string;
    hora_fin: string;
    estado: string;
    motivo: string;
}