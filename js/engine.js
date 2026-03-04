/**
 * Engine.js - Lógica matemática de estadística y probabilidad
 */

const Engine = {
    // --- Estadística Descriptiva ---
    calculateStats(data) {
        if (!data || data.length === 0) return null;
        
        const sorted = [...data].sort((a, b) => a - b);
        const sum = data.reduce((a, b) => a + b, 0);
        const mean = sum / data.length;
        
        // Mediana
        let median;
        const mid = Math.floor(sorted.length / 2);
        if (sorted.length % 2 === 0) {
            median = (sorted[mid - 1] + sorted[mid]) / 2;
        } else {
            median = sorted[mid];
        }

        // Moda
        const counts = {};
        data.forEach(n => counts[n] = (counts[n] || 0) + 1);
        let maxFreq = 0;
        let modes = [];
        for (const n in counts) {
            if (counts[n] > maxFreq) {
                maxFreq = counts[n];
                modes = [n];
            } else if (counts[n] === maxFreq) {
                modes.push(n);
            }
        }
        const mode = modes.length === data.length ? "No hay moda" : modes.join(', ');

        // Rango
        const range = sorted[sorted.length - 1] - sorted[0];

        // Varianza y Desviación
        const variance = data.reduce((a, b) => a + Math.pow(b - mean, 2), 0) / data.length;
        const stdDev = Math.sqrt(variance);

        return {
            mean: mean.toFixed(2),
            median: median.toFixed(2),
            mode: mode,
            range: range.toFixed(2),
            variance: variance.toFixed(2),
            stdDev: stdDev.toFixed(2),
            sorted: sorted,
            counts: counts
        };
    },

    // --- Tabla de Frecuencias ---
    generateFrequencyTable(data) {
        const counts = {};
        data.forEach(n => counts[n] = (counts[n] || 0) + 1);
        
        const uniqueData = Object.keys(counts).sort((a, b) => a - b);
        const total = data.length;
        let accumulatedFi = 0;
        
        return uniqueData.map(val => {
            const fi = counts[val];
            const fr = fi / total;
            accumulatedFi += fi;
            const Fi = accumulatedFi;
            const Fr = Fi / total;
            
            return {
                x: val,
                fi: fi,
                fr: fr.toFixed(4),
                Fi: Fi,
                Fr: Fr.toFixed(4)
            };
        });
    },

    // --- Probabilidad y Conjuntos ---
    getSets(strA, strB) {
        const setA = new Set(strA.split(',').map(s => s.trim()).filter(s => s !== ''));
        const setB = new Set(strB.split(',').map(s => s.trim()).filter(s => s !== ''));
        return { setA, setB };
    },

    union(setA, setB) {
        return new Set([...setA, ...setB]);
    },

    intersection(setA, setB) {
        return new Set([...setA].filter(x => setB.has(x)));
    },

    difference(setA, setB) {
        return new Set([...setA].filter(x => !setB.has(x)));
    },

    // --- Combinatoria ---
    factorial(n) {
        if (n < 0) return 0;
        if (n === 0 || n === 1) return 1;
        let res = 1;
        for (let i = 2; i <= n; i++) res *= i;
        return res;
    },

    permutation(n, r) {
        if (n < r) return 0;
        return this.factorial(n) / this.factorial(n - r);
    },

    combination(n, r) {
        if (n < r) return 0;
        return this.factorial(n) / (this.factorial(r) * this.factorial(n - r));
    }
};
