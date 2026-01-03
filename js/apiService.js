// js/apiService.js - VERSIÓN DEMO (MOCKED)

console.log("Modo Demo Activado: Datos estáticos cargados.");

// Datos falsos para rellenar las tablas
const datosFalsos = {
    vendedores: [
        { id: 1, nombre: "Juan Pérez", activo: 1 },
        { id: 2, nombre: "María López", activo: 1 }
    ],
    repartidores: [
        { id: 1, nombre: "Carlos Veloz", activo: 1 },
        { id: 2, nombre: "Moto 01", activo: 1 }
    ],
    asistencias: [
        { id: 1, empleado: "Admin", entrada: "08:00:00", salida: "17:00:00", fecha: "2025-01-02" },
        { id: 2, empleado: "Vendedor 1", entrada: "08:05:00", salida: null, fecha: "2025-01-02" },
        { id: 3, empleado: "Repartidor", entrada: "08:10:00", salida: "16:30:00", fecha: "2025-01-02" }
    ],
    repartos: [
        { id: 101, destino: "Taller Mecánico El Tuercas", repartidor: "Carlos Veloz", estado: "Entregado", total: "$500" },
        { id: 102, destino: "Refaccionaria del Sur", repartidor: "Moto 01", estado: "En ruta", total: "$1200" }
    ]
};

// Simulador de respuestas exitosas
const successResponse = (data) => Promise.resolve({ status: 'success', data: data });

const api = {
    // --- VENDEDORES ---
    getVendedores: () => successResponse(datosFalsos.vendedores),
    saveVendedor: () => successResponse({ id: 99 }), 
    updateVendedor: () => successResponse({}),
    deleteVendedor: () => successResponse({}),

    // --- REPARTIDORES ---
    getRepartidores: () => successResponse(datosFalsos.repartidores),
    saveRepartidor: () => successResponse({ id: 99 }),

    // --- ASISTENCIAS (Bitácora) ---
    getAsistenciasDelDia: () => successResponse(datosFalsos.asistencias),
    getAsistencias: () => successResponse(datosFalsos.asistencias), // Alias
    
    // --- REPARTOS Y CONFIG ---
    getRepartos: () => successResponse(datosFalsos.repartos),
    getConfiguracion: () => successResponse({ nombre_empresa: "Kung Fu Refaccionaria", iva: 16 }),
    
    // --- LOGIN ---
    login: (u, p) => successResponse({ nombre: u, rol: "Demo User" }),

    // --- FUNCIONES GENÉRICAS (Para evitar errores si se llaman) ---
    callApi: () => successResponse([]),
    getDestinos: () => successResponse([]),
    getMetodosPago: () => successResponse([]),
    getMetodosPagoActivos: () => successResponse([])
};

window.api = api;