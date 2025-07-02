//convierte una fecha UTC a una fecha formateada según la zona horaria del usuario
export function formatearFechaUTC(fechaUTC: string, zona: string): string {
    const fecha = new Date(fechaUTC);

    return new Intl.DateTimeFormat("es-CR", {
        timeZone: zona,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
    }).format(fecha);
}
