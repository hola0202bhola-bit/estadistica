/**
 * Charts.js - Configuración de Chart.js con estética minimalista
 */

let charts = {};

const Charts = {
    updateHistogram(ctx, tableData) {
        if (charts.histogram) charts.histogram.destroy();
        
        const labels = tableData.map(d => d.x);
        const fiData = tableData.map(d => d.fi);

        charts.histogram = new Chart(ctx, {
            data: {
                labels: labels,
                datasets: [
                    {
                        type: 'bar',
                        label: 'Frecuencia Absoluta (fi)',
                        data: fiData,
                        backgroundColor: 'rgba(0, 35, 102, 0.6)',
                        borderColor: '#002366',
                        borderWidth: 1
                    },
                    {
                        type: 'line',
                        label: 'Polígono de Frecuencias',
                        data: fiData,
                        borderColor: '#ff4757',
                        tension: 0.1,
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    },

    updateOgive(ctx, tableData) {
        if (charts.ogive) charts.ogive.destroy();

        const labels = tableData.map(d => d.x);
        const FiData = tableData.map(d => d.Fi);

        charts.ogive = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Frecuencia Acumulada (Fi)',
                    data: FiData,
                    borderColor: '#2ed573',
                    tension: 0.2,
                    fill: true,
                    backgroundColor: 'rgba(46, 213, 115, 0.1)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true }
                }
            }
        });
    },

    updatePareto(ctx, tableData) {
        if (charts.pareto) charts.pareto.destroy();

        // Ordenar datos por fi descendente para Pareto
        const sortedData = [...tableData].sort((a, b) => b.fi - a.fi);
        const labels = sortedData.map(d => d.x);
        const fiData = sortedData.map(d => d.fi);
        
        // Calcular porcentaje acumulado para Pareto
        const total = fiData.reduce((a, b) => a + b, 0);
        let currentFi = 0;
        const FrData = fiData.map(fi => {
            currentFi += fi;
            return (currentFi / total) * 100;
        });

        charts.pareto = new Chart(ctx, {
            data: {
                labels: labels,
                datasets: [
                    {
                        type: 'bar',
                        label: 'Frecuencia (fi)',
                        data: fiData,
                        backgroundColor: '#1e90ff',
                        yAxisID: 'y'
                    },
                    {
                        type: 'line',
                        label: 'Porcentaje Acumulado (%)',
                        data: FrData,
                        borderColor: '#ff6348',
                        yAxisID: 'y1',
                        fill: false
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: {
                        type: 'linear',
                        display: true,
                        position: 'left',
                        beginAtZero: true
                    },
                    y1: {
                        type: 'linear',
                        display: true,
                        position: 'right',
                        beginAtZero: true,
                        max: 100,
                        grid: { drawOnChartArea: false }
                    }
                }
            }
        });
    }
};
