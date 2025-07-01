export function formatearFechaUTC(fechaUTC: string, zona: string): string {
    const fecha = new Date(fechaUTC);

    return new Intl.DateTimeFormat("es-CR", {
        timeZone: zona,
        year: "numeric",
        month: "2-digit",   // ← "06"
        day: "2-digit",     // ← "30"
        hour: "2-digit",    // ← "17"
        minute: "2-digit",  // ← "45"
        hour12: false       // ← Siempre formato 24h
    }).format(fecha);
}
