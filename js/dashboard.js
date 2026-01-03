document.addEventListener('DOMContentLoaded', () => {
    console.log("=== PÁGINA REPORTES CARGADA (MODO DEMO) ===");

    // ============================================
    // ELEMENTOS DEL DOM
    // ============================================
    const mesSelect = document.getElementById('mes');
    const añoSelect = document.getElementById('año');
    const btnCargar = document.getElementById('btnCargar');
    const tablaBody = document.getElementById('tablaBody');

    let chartRepartos = null;
    let chartGanancias = null;
    let estadisticasActuales = [];

    // ============================================
    // UTILIDADES
    // ============================================

    function formatearMoneda(valor) {
        return new Intl.NumberFormat('es-MX', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        }).format(valor);
    }

    function generarColores(cantidad) {
        const coloresBase = [
            '#d90429', '#ff6b6b', '#ffa94d', '#51cf66', '#47b881',
            '#3291ff', '#7c3aed', '#ec4899', '#f43f5e', '#f59e0b'
        ];
        let colores = [];
        for (let i = 0; i < cantidad; i++) {
            colores.push(coloresBase[i % coloresBase.length]);
        }
        return colores;
    }

    // ============================================
    // INICIALIZACIÓN
    // ============================================
    
    function inicializarSelectors() {
        const hoje = new Date();
        const mesActual = hoje.getMonth() + 1;
        const añoActual = hoje.getFullYear();

        // Llenar select de años
        for (let i = -2; i <= 5; i++) {
            const año = añoActual + i;
            const option = document.createElement('option');
            option.value = año;
            option.textContent = año;
            if (i === 0) option.selected = true;
            añoSelect.appendChild(option);
        }
        // Establecer mes actual
        mesSelect.value = mesActual;
    }

    // ============================================
    // CARGAR ESTADÍSTICAS (MODIFICADO PARA DEMO)
    // ============================================

    async function cargarEstadisticas() {
        const mes = parseInt(mesSelect.value);
        const año = parseInt(añoSelect.value);

        btnCargar.disabled = true;
        btnCargar.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Cargando...';

        // Simulamos un pequeño retraso para que parezca real
        setTimeout(() => {
            try {
                // ----------------------------------------------------
                // 1. DATOS FALSOS PARA LA TABLA Y GRÁFICAS
                // ----------------------------------------------------
                // Aquí inventamos datos para que el reclutador vea movimiento
                const datosDemo = [
                    { nombre: "Carlos Veloz", repartos: 45, tarifa_viaje: 2250, ganancia_repartidor: 1800, ganancia_empresa: 450 },
                    { nombre: "Moto 01 (Juan)", repartos: 38, tarifa_viaje: 1900, ganancia_repartidor: 1520, ganancia_empresa: 380 },
                    { nombre: "Roberto Flash", repartos: 32, tarifa_viaje: 1600, ganancia_repartidor: 1280, ganancia_empresa: 320 },
                    { nombre: "Repartidor Extra", repartos: 15, tarifa_viaje: 750, ganancia_repartidor: 600, ganancia_empresa: 150 }
                ];

                estadisticasActuales = datosDemo;

                // ----------------------------------------------------
                // 2. DATOS FALSOS PARA LAS TARJETAS DE COMPARATIVA
                // ----------------------------------------------------
                const comparativaDemo = {
                    totales_actual: {
                        repartos: 130,
                        ganancia_repartidores: 5200
                    },
                    totales_anterior: {
                        repartos: 110,
                        ganancia_repartidores: 4400
                    },
                    diferencias: {
                        repartos_pct: 18.2, // Positivo para que se vea verde
                        ganancia_pct: 15.5
                    }
                };

                // Ejecutamos las funciones de renderizado con los datos falsos
                actualizarComparativa(comparativaDemo);
                renderizarGraficos();
                renderizarTabla();

                Swal.fire({
                    icon: 'success',
                    title: 'Datos Actualizados',
                    text: `Mostrando demo para ${mesSelect.options[mesSelect.selectedIndex].text} de ${año}`,
                    timer: 1500,
                    showConfirmButton: false
                });

            } catch (error) {
                console.error('Error:', error);
                estadisticasActuales = [];
                limpiarGraficos();
                renderizarTabla();
            } finally {
                btnCargar.disabled = false;
                btnCargar.innerHTML = '<i class="fas fa-chart-line"></i> Cargar Datos';
            }
        }, 800); // Retraso de 0.8 segundos
    }

    // ============================================
    // RENDERIZAR GRÁFICOS (ORIGINAL)
    // ============================================

    function renderizarGraficos() {
        if (!estadisticasActuales || estadisticasActuales.length === 0) {
            limpiarGraficos();
            return;
        }
        renderizarGraficoPastel();
        renderizarGraficoBarras();
    }

    function renderizarGraficoPastel() {
        const ctx = document.getElementById('chartRepartos');
        if(!ctx) return; // Validación extra

        const labels = estadisticasActuales.map(e => e.nombre);
        const data = estadisticasActuales.map(e => e.repartos);
        const colores = generarColores(labels.length);

        if (chartRepartos) {
            chartRepartos.destroy();
        }

        chartRepartos = new Chart(ctx.getContext('2d'), {
            type: 'doughnut',
            data: {
                labels: labels,
                datasets: [{
                    data: data,
                    backgroundColor: colores,
                    borderColor: 'white',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'right',
                        labels: { padding: 15, font: { family: "'Poppins', sans-serif", size: 12 } }
                    },
                    tooltip: {
                        callbacks: {
                            label: function(context) {
                                const total = context.dataset.data.reduce((a, b) => a + b, 0);
                                const percentage = ((context.parsed / total) * 100).toFixed(1);
                                return context.label + ': ' + context.parsed + ' repartos (' + percentage + '%)';
                            }
                        }
                    }
                }
            }
        });
    }

    function renderizarGraficoBarras() {
        const ctx = document.getElementById('chartGanancias');
        if(!ctx) return;

        const labels = estadisticasActuales.map(e => e.nombre);
        const data = estadisticasActuales.map(e => e.ganancia_repartidor);
        const colores = generarColores(labels.length);

        if (chartGanancias) {
            chartGanancias.destroy();
        }

        chartGanancias = new Chart(ctx.getContext('2d'), {
            type: 'bar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Ganancia Repartidor (MXN)',
                    data: data,
                    backgroundColor: colores,
                    borderColor: 'white',
                    borderWidth: 1
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                indexAxis: 'y',
                plugins: {
                    legend: { display: true, labels: { font: { family: "'Poppins', sans-serif" } } },
                    tooltip: {
                        callbacks: {
                            label: function(context) { return '$' + formatearMoneda(context.parsed.x); }
                        }
                    }
                },
                scales: {
                    x: { ticks: { callback: function(value) { return '$' + formatearMoneda(value); } } }
                }
            }
        });
    }

    function limpiarGraficos() {
        if (chartRepartos) { chartRepartos.destroy(); chartRepartos = null; }
        if (chartGanancias) { chartGanancias.destroy(); chartGanancias = null; }
    }

    // ============================================
    // RENDERIZAR TABLA (ORIGINAL)
    // ============================================

    function renderizarTabla() {
        if (!estadisticasActuales || estadisticasActuales.length === 0) {
            tablaBody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 20px; color: #999;">No hay datos para mostrar</td></tr>';
            limpiarTotales();
            return;
        }

        tablaBody.innerHTML = estadisticasActuales.map(item => `
            <tr>
                <td><strong>${item.nombre}</strong></td>
                <td>${item.repartos}</td>
                <td>$${formatearMoneda(item.tarifa_viaje)}</td>
                <td style="color: var(--primary-red); font-weight: 600;">$${formatearMoneda(item.ganancia_repartidor)}</td>
                <td>$${formatearMoneda(item.ganancia_empresa)}</td>
            </tr>
        `).join('');

        calcularTotales();
    }

    function calcularTotales() {
        let totalRepartos = 0;
        let totalTarifa = 0;
        let totalGananciaRepartidor = 0;
        let totalGananciaEmpresa = 0;

        estadisticasActuales.forEach(item => {
            totalRepartos += item.repartos;
            totalTarifa += item.tarifa_viaje;
            totalGananciaRepartidor += item.ganancia_repartidor;
            totalGananciaEmpresa += item.ganancia_empresa;
        });

        const elTotalRepartos = document.getElementById('total-repartos');
        if(elTotalRepartos) elTotalRepartos.textContent = totalRepartos;

        const elTotalTarifa = document.getElementById('total-tarifa');
        if(elTotalTarifa) elTotalTarifa.textContent = '$' + formatearMoneda(totalTarifa);

        const elTotalGananciaRep = document.getElementById('total-ganancia-repartidor');
        if(elTotalGananciaRep) elTotalGananciaRep.textContent = '$' + formatearMoneda(totalGananciaRepartidor);

        const elTotalGananciaEmp = document.getElementById('total-ganancia-empresa');
        if(elTotalGananciaEmp) elTotalGananciaEmp.textContent = '$' + formatearMoneda(totalGananciaEmpresa);
    }

    function limpiarTotales() {
        ['total-repartos', 'total-tarifa', 'total-ganancia-repartidor', 'total-ganancia-empresa'].forEach(id => {
            const el = document.getElementById(id);
            if(el) el.textContent = '-';
        });
    }

    // ============================================
    // COMPARATIVA MESES (ORIGINAL)
    // ============================================

    function actualizarComparativa(data) {
        if (!data) return;

        const { totales_actual, totales_anterior, diferencias } = data;

        // Repartos
        const elRepActual = document.getElementById('comparativa-repartos-actual');
        if(elRepActual) elRepActual.textContent = `Mes actual: ${totales_actual.repartos}`;
        
        const elRepAnterior = document.getElementById('comparativa-repartos-anterior');
        if(elRepAnterior) elRepAnterior.textContent = `Mes anterior: ${totales_anterior.repartos}`;
        
        const pctRepartos = document.getElementById('comparativa-repartos-pct');
        if(pctRepartos) {
            pctRepartos.textContent = `${diferencias.repartos_pct > 0 ? '+' : ''}${diferencias.repartos_pct}%`;
            pctRepartos.className = `pct ${diferencias.repartos_pct >= 0 ? 'positive' : 'negative'}`;
        }

        // Ganancias
        const elGanActual = document.getElementById('comparativa-ganancias-actual');
        if(elGanActual) elGanActual.textContent = `Mes actual: $${formatearMoneda(totales_actual.ganancia_repartidores)}`;
        
        const elGanAnterior = document.getElementById('comparativa-ganancias-anterior');
        if(elGanAnterior) elGanAnterior.textContent = `Mes anterior: $${formatearMoneda(totales_anterior.ganancia_repartidores)}`;
        
        const pctGanancia = document.getElementById('comparativa-ganancias-pct');
        if(pctGanancia) {
            pctGanancia.textContent = `${diferencias.ganancia_pct > 0 ? '+' : ''}${diferencias.ganancia_pct}%`;
            pctGanancia.className = `pct ${diferencias.ganancia_pct >= 0 ? 'positive' : 'negative'}`;
        }
    }

    // ============================================
    // EVENT LISTENERS
    // ============================================

    btnCargar.addEventListener('click', cargarEstadisticas);
    mesSelect.addEventListener('change', cargarEstadisticas);
    añoSelect.addEventListener('change', cargarEstadisticas);

    // ============================================
    // INICIALIZAR
    // ============================================

    inicializarSelectors();
    // Cargamos las estadísticas falsas al inicio
    cargarEstadisticas();

});