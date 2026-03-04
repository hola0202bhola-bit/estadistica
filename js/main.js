/**
 * Main.js - Controlador de UI y navegación
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- Referencias UI ---
    const btnCalculate = document.getElementById('btn-calculate');
    const btnRandom = document.getElementById('btn-random');
    const dataRaw = document.getElementById('data-raw');
    const tableBody = document.querySelector('#frequency-table tbody');
    
    // Resultados Stats
    const resMean = document.getElementById('res-mean');
    const resMedian = document.getElementById('res-median');
    const resMode = document.getElementById('res-mode');
    const resRange = document.getElementById('res-range');
    const resVariance = document.getElementById('res-variance');
    const resStd = document.getElementById('res-std');

    // Conjuntos
    const setAInput = document.getElementById('set-a');
    const setBInput = document.getElementById('set-b');
    const resUnion = document.getElementById('res-union');
    const resIntersection = document.getElementById('res-intersection');
    const resDifference = document.getElementById('res-difference');

    // Combinatoria
    const combN = document.getElementById('comb-n');
    const combR = document.getElementById('comb-r');
    const resPermutation = document.getElementById('res-permutation');
    const resCombination = document.getElementById('res-combination');

    // Gráficos
    const ctxHistogram = document.getElementById('chart-histogram').getContext('2d');
    const ctxOgive = document.getElementById('chart-ogive').getContext('2d');
    const ctxPareto = document.getElementById('chart-pareto').getContext('2d');

    // --- Navegación ---
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');
    const navLinks = document.querySelectorAll('.nav-links li');

    burger.addEventListener('click', () => {
        nav.classList.toggle('nav-active');
        navLinks.forEach((link, index) => {
            if (link.style.animation) {
                link.style.animation = '';
            } else {
                link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
            }
        });
        burger.classList.toggle('toggle');
    });

    // --- Lógica Principal ---

    const processData = () => {
        const raw = dataRaw.value;
        const dataArr = raw.split(',')
            .map(s => s.trim())
            .filter(s => s !== '' && !isNaN(s))
            .map(Number);

        if (dataArr.length === 0) return;

        // 1. Estadísticas Descriptivas
        const stats = Engine.calculateStats(dataArr);
        if (stats) {
            resMean.textContent = stats.mean;
            resMedian.textContent = stats.median;
            resMode.textContent = stats.mode;
            resRange.textContent = stats.range;
            resVariance.textContent = stats.variance;
            resStd.textContent = stats.stdDev;
        }

        // 2. Tabla de Frecuencias
        const tableData = Engine.generateFrequencyTable(dataArr);
        renderTable(tableData);

        // 3. Gráficos
        Charts.updateHistogram(ctxHistogram, tableData);
        Charts.updateOgive(ctxOgive, tableData);
        Charts.updatePareto(ctxPareto, tableData);

        // 4. Diagrama de Árbol (Simple visual)
        renderTree(dataArr.slice(0, 3)); // Usar primeros 3 datos para el ejemplo
    };

    const renderTable = (data) => {
        tableBody.innerHTML = '';
        data.forEach(row => {
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${row.x}</td>
                <td>${row.fi}</td>
                <td>${row.fr}</td>
                <td>${row.Fi}</td>
                <td>${row.Fr}</td>
            `;
            tableBody.appendChild(tr);
        });
    };

    const renderTree = (sample) => {
        const treeDiv = document.getElementById('tree-diagram');
        treeDiv.innerHTML = '';
        
        if (sample.length === 0) {
            treeDiv.textContent = 'Ingrese datos para ver el diagrama.';
            return;
        }

        // Estructura visual simple
        const container = document.createElement('div');
        container.style.textAlign = 'center';
        container.innerHTML = `<strong>Raíz</strong><br>|`;
        
        const branchContainer = document.createElement('div');
        branchContainer.style.display = 'flex';
        branchContainer.style.justifyContent = 'center';
        branchContainer.style.gap = '20px';

        sample.forEach(val => {
            const branch = document.createElement('div');
            branch.innerHTML = `--- [${val}]`;
            branchContainer.appendChild(branch);
        });

        container.appendChild(branchContainer);
        treeDiv.appendChild(container);
    };

    // --- Eventos ---
    btnCalculate.addEventListener('click', processData);

    btnRandom.addEventListener('click', () => {
        const randoms = Array.from({ length: 20 }, () => Math.floor(Math.random() * 100));
        dataRaw.value = randoms.join(', ');
        processData();
    });

    // Conjuntos en tiempo real
    const updateSets = () => {
        const { setA, setB } = Engine.getSets(setAInput.value, setBInput.value);
        resUnion.textContent = Array.from(Engine.union(setA, setB)).join(', ') || '-';
        resIntersection.textContent = Array.from(Engine.intersection(setA, setB)).join(', ') || '-';
        resDifference.textContent = Array.from(Engine.difference(setA, setB)).join(', ') || '-';
    };

    setAInput.addEventListener('input', updateSets);
    setBInput.addEventListener('input', updateSets);

    // Combinatoria en tiempo real
    const updateCombinatorics = () => {
        const n = parseInt(combN.value);
        const r = parseInt(combR.value);
        if (!isNaN(n) && !isNaN(r)) {
            resPermutation.textContent = Engine.permutation(n, r).toLocaleString();
            resCombination.textContent = Engine.combination(n, r).toLocaleString();
        } else {
            resPermutation.textContent = '-';
            resCombination.textContent = '-';
        }
    };

    combN.addEventListener('input', updateCombinatorics);
    combR.addEventListener('input', updateCombinatorics);

    // Inicialización suave
    dataRaw.value = "12, 15, 12, 18, 20, 15, 15, 22, 20, 18, 12, 10, 25, 30, 20, 15, 18, 12, 20, 22";
    processData();
});
