// Consolidated JavaScript for all pages
// Common calculator functionality
let calcExpression = '';

function initCalculator() {
    const calcDisplay = document.getElementById('calc-display');
    const calcButtons = document.querySelectorAll('.calc-btn');
    const clearCalcBtn = document.getElementById('clear-calc');

    if (!calcDisplay) return; // Calculator not present on this page

    calcButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const value = btn.getAttribute('data-value');
            if (value === '=') {
                try {
                    let expr = calcExpression.replace(/\^/g, '**');
                    expr = expr.replace(/sin\(/g, 'Math.sin(');
                    expr = expr.replace(/cos\(/g, 'Math.cos(');
                    expr = expr.replace(/tan\(/g, 'Math.tan(');
                    expr = expr.replace(/log\(/g, 'Math.log10(');
                    expr = expr.replace(/ln\(/g, 'Math.log(');
                    expr = expr.replace(/sqrt\(/g, 'Math.sqrt(');
                    calcExpression = eval(expr).toString();
                    calcDisplay.value = calcExpression;
                } catch {
                    calcDisplay.value = 'Error';
                    calcExpression = '';
                }
            } else if (value === 'C') {
                calcExpression = '';
                calcDisplay.value = '';
            } else if (value === 'DEL') {
                calcExpression = calcExpression.slice(0, -1);
                calcDisplay.value = calcExpression;
            } else {
                calcExpression += value;
                calcDisplay.value = calcExpression;
            }
        });
    });

    if (clearCalcBtn) {
        clearCalcBtn.addEventListener('click', () => {
            calcExpression = '';
            calcDisplay.value = '';
        });
    }
}

// Page-specific initialization
document.addEventListener('DOMContentLoaded', () => {
    initCalculator(); // Always try to init calculator

    const title = document.title;

    if (title === 'Quantity of Heat') {
        initQuantityOfHeat();
    } else if (title === 'Temperature') {
        initTemperature();
    } else if (title === 'Thermal Expansion') {
        initThermalExpansion();
    } else if (title === 'Zeroth Law') {
        initZerothLaw();
    } else if (title === 'Heat Transfer') {
        initHeatTransfer();
    }
});

// Quantity of Heat page
function initQuantityOfHeat() {
    // Material properties with three states (solid, liquid, gas) - values in SI units (J/kg·K for specific heat, J/kg for latent heat)
    const materials = {
        water: {
            solid: { specificHeat: 2090, latentHeat: 334000, meltingPoint: 0, boilingPoint: 100, img: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 4186, latentHeat: 2260000, meltingPoint: 0, boilingPoint: 100, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 2010, latentHeat: 0, meltingPoint: 0, boilingPoint: 100, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        iron: {
            solid: { specificHeat: 450, latentHeat: 247000, meltingPoint: 1538, boilingPoint: 2862, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 800, latentHeat: 6090000, meltingPoint: 1538, boilingPoint: 2862, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 500, latentHeat: 0, meltingPoint: 1538, boilingPoint: 2862, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        aluminum: {
            solid: { specificHeat: 900, latentHeat: 397000, meltingPoint: 660, boilingPoint: 2470, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 1080, latentHeat: 11400000, meltingPoint: 660, boilingPoint: 2470, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 1000, latentHeat: 0, meltingPoint: 660, boilingPoint: 2470, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        copper: {
            solid: { specificHeat: 385, latentHeat: 205000, meltingPoint: 1085, boilingPoint: 2562, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 500, latentHeat: 4730000, meltingPoint: 1085, boilingPoint: 2562, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 400, latentHeat: 0, meltingPoint: 1085, boilingPoint: 2562, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        gold: {
            solid: { specificHeat: 130, latentHeat: 63000, meltingPoint: 1064, boilingPoint: 2700, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 150, latentHeat: 1600000, meltingPoint: 1064, boilingPoint: 2700, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 120, latentHeat: 0, meltingPoint: 1064, boilingPoint: 2700, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        mercury: {
            solid: { specificHeat: 140, latentHeat: 11000, meltingPoint: -39, boilingPoint: 357, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 140, latentHeat: 296000, meltingPoint: -39, boilingPoint: 357, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 100, latentHeat: 0, meltingPoint: -39, boilingPoint: 357, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        lead: {
            solid: { specificHeat: 130, latentHeat: 25000, meltingPoint: 327, boilingPoint: 1749, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 160, latentHeat: 871000, meltingPoint: 327, boilingPoint: 1749, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 120, latentHeat: 0, meltingPoint: 327, boilingPoint: 1749, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        silver: {
            solid: { specificHeat: 235, latentHeat: 88000, meltingPoint: 962, boilingPoint: 2162, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 280, latentHeat: 2400000, meltingPoint: 962, boilingPoint: 2162, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 200, latentHeat: 0, meltingPoint: 962, boilingPoint: 2162, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        tin: {
            solid: { specificHeat: 230, latentHeat: 59000, meltingPoint: 232, boilingPoint: 2602, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 250, latentHeat: 2960000, meltingPoint: 232, boilingPoint: 2602, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 200, latentHeat: 0, meltingPoint: 232, boilingPoint: 2602, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        },
        zinc: {
            solid: { specificHeat: 390, latentHeat: 112000, meltingPoint: 420, boilingPoint: 907, img: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=300&fit=crop' },
            liquid: { specificHeat: 480, latentHeat: 1750000, meltingPoint: 420, boilingPoint: 907, img: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=300&fit=crop' },
            gas: { specificHeat: 300, latentHeat: 0, meltingPoint: 420, boilingPoint: 907, img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop' }
        }
    };

    // DOM elements
    const materialSelect = document.getElementById('material');
    const propertiesDiv = document.getElementById('properties');
    const propText = document.getElementById('prop-text');
    const inputsSection = document.getElementById('inputs');
    const calculatorSection = document.getElementById('calculator');
    const predictionsSection = document.getElementById('predictions');
    const predictedQSelect = document.getElementById('predictedQ');
    const predictedStateSelect = document.getElementById('predictedState');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultsSection = document.getElementById('results');
    const phaseImg = document.getElementById('phaseImg');
    const phaseText = document.getElementById('phaseText');
    const qDisplay = document.getElementById('qDisplay');
    const stateDisplay = document.getElementById('stateDisplay');
    const accuracyDisplay = document.getElementById('accuracyDisplay');
    const breakdown = document.getElementById('breakdown');
    const canvas = document.getElementById('heatChart');
    const ctx = canvas ? canvas.getContext('2d') : null;
    const exportBtn = document.getElementById('exportBtn');
    const restartBtn = document.getElementById('restartBtn');

    // Variables
    let actualQ = 0;
    let actualState = 'solid';
    let predictedQ = '';
    let predictedState = '';
    let heatBreakdown = [];

    // Material selection
    materialSelect.addEventListener('change', () => {
        const material = materialSelect.value;
        if (material) {
            const mat = materials[material];
            propText.innerHTML = `
                <strong>Solid:</strong> C = ${mat.solid.specificHeat} J/kg·K, Lf = ${mat.solid.latentHeat} J/kg<br>
                <strong>Liquid:</strong> C = ${mat.liquid.specificHeat} J/kg·K, Lv = ${mat.liquid.latentHeat} J/kg<br>
                <strong>Gas:</strong> C = ${mat.gas.specificHeat} J/kg·K<br>
                Melting Point: ${mat.solid.meltingPoint}°C, Boiling Point: ${mat.solid.boilingPoint}°C
            `;
            propertiesDiv.style.display = 'block';
            inputsSection.style.display = 'grid';
            calculatorSection.style.display = 'block';
            predictionsSection.style.display = 'none';
            resultsSection.style.display = 'none';
        } else {
            propertiesDiv.style.display = 'none';
            inputsSection.style.display = 'none';
            calculatorSection.style.display = 'none';
            predictionsSection.style.display = 'none';
            resultsSection.style.display = 'none';
        }
    });

    // Predict button
    const predictBtn = document.createElement('button');
    predictBtn.id = 'predictBtn';
    predictBtn.innerHTML = '<i class="fas fa-brain"></i> Predict';
    predictBtn.addEventListener('click', () => {
        const mass = parseFloat(document.getElementById('mass').value);
        const initialTemp = parseFloat(document.getElementById('initialTemp').value);
        const finalTemp = parseFloat(document.getElementById('finalTemp').value);

        if (isNaN(mass) || isNaN(initialTemp) || isNaN(finalTemp)) {
            alert('Please enter valid numbers for all inputs.');
            return;
        }

        if (finalTemp < initialTemp) {
            alert('Final temperature must be higher than initial for heating (cooling not supported yet).');
            return;
        }

        predictionsSection.style.display = 'grid';
        resultsSection.style.display = 'none';
    });
    inputsSection.appendChild(predictBtn);

    // Calculate button
    calculateBtn.addEventListener('click', () => {
        predictedQ = predictedQSelect.value;
        predictedState = predictedStateSelect.value;

        const material = materials[materialSelect.value];
        const mass = parseFloat(document.getElementById('mass').value);
        const initialTemp = parseFloat(document.getElementById('initialTemp').value);
        const finalTemp = parseFloat(document.getElementById('finalTemp').value);

        // Reset
        actualQ = 0;
        heatBreakdown = [];
        let currentTemp = initialTemp;
        actualState = 'solid';

        // Phase 1: Solid to Liquid
        if (currentTemp < material.solid.meltingPoint && finalTemp >= material.solid.meltingPoint) {
            const qHeatingSolid = mass * material.solid.specificHeat * (material.solid.meltingPoint - currentTemp);
            actualQ += qHeatingSolid;
            heatBreakdown.push(`Heating solid: ${qHeatingSolid.toFixed(0)} J`);
            const qMelting = mass * material.solid.latentHeat;
            actualQ += qMelting;
            heatBreakdown.push(`Melting: ${qMelting.toFixed(0)} J`);
            currentTemp = material.solid.meltingPoint;
            actualState = 'liquid';
        }

        // Phase 2: Liquid to Gas
        if (currentTemp < material.liquid.boilingPoint && finalTemp >= material.liquid.boilingPoint) {
            const qHeatingLiquid = mass * material.liquid.specificHeat * (material.liquid.boilingPoint - currentTemp);
            actualQ += qHeatingLiquid;
            heatBreakdown.push(`Heating liquid: ${qHeatingLiquid.toFixed(0)} J`);
            const qBoiling = mass * material.liquid.latentHeat;
            actualQ += qBoiling;
            heatBreakdown.push(`Boiling: ${qBoiling.toFixed(0)} J`);
            currentTemp = material.liquid.boilingPoint;
            actualState = 'gas';
        }

        // Phase 3: Final heating
        let currentPhase = actualState;
        const finalQ = mass * material[currentPhase].specificHeat * (finalTemp - currentTemp);
        actualQ += finalQ;
        heatBreakdown.push(`Final heating (${currentPhase}): ${finalQ.toFixed(0)} J`);

        // Update displays
        updatePhase(material, actualState);
        qDisplay.textContent = `Actual Q: ${actualQ.toFixed(0)} J | Predicted: ${predictedQ}`;
        stateDisplay.textContent = `Actual State: ${actualState.charAt(0).toUpperCase() + actualState.slice(1)} | Predicted: ${predictedState.charAt(0).toUpperCase() + predictedState.slice(1)}`;
        breakdown.textContent = 'Breakdown: ' + heatBreakdown.join(' | ');
        if (ctx) drawHeatChart();
        calculateAccuracy();
        resultsSection.style.display = 'block';
    });

    // Update phase visuals
    function updatePhase(material, state) {
        phaseImg.classList.remove('fade-in');
        setTimeout(() => phaseImg.classList.add('fade-in'), 10);
        phaseImg.src = material[state].img;
        phaseText.textContent = state.charAt(0).toUpperCase() + state.slice(1);
    }

    // Draw heat chart
    function drawHeatChart() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const material = materials[materialSelect.value];
        const mass = parseFloat(document.getElementById('mass').value);
        const initialTemp = parseFloat(document.getElementById('initialTemp').value);
        const finalTemp = parseFloat(document.getElementById('finalTemp').value);

        // Draw axes
        ctx.strokeStyle = '#333';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(50, 50);
        ctx.lineTo(50, canvas.height - 50);
        ctx.lineTo(canvas.width - 50, canvas.height - 50);
        ctx.stroke();

        // Axis labels
        ctx.fillStyle = '#333';
        ctx.font = '14px Arial';
        ctx.fillText('Q (J)', canvas.width - 80, canvas.height - 20);
        ctx.fillText('T (K)', 10, 40);

        // Add numbers
        const qMax = actualQ;
        const tempMinK = initialTemp + 273.15;
        const tempMaxK = finalTemp + 273.15;
        const tempRangeK = tempMaxK - tempMinK;

        for (let i = 0; i <= 5; i++) {
            const q = (qMax * i) / 5;
            const x = 50 + (q / qMax) * (canvas.width - 100);
            ctx.beginPath();
            ctx.moveTo(x, canvas.height - 50);
            ctx.lineTo(x, canvas.height - 45);
            ctx.stroke();
            ctx.fillText(q.toFixed(0), x - 10, canvas.height - 30);

            const tempK = tempMinK + (tempRangeK * i) / 5;
            const tempC = tempK - 273.15;
            const y = canvas.height - 50 - ((tempK - tempMinK) / tempRangeK) * (canvas.height - 100);
            ctx.beginPath();
            ctx.moveTo(50, y);
            ctx.lineTo(55, y);
            ctx.stroke();
            ctx.fillText(`${tempK.toFixed(0)}K`, 10, y - 5);
            ctx.fillText(`(${tempC.toFixed(0)}°C)`, 10, y + 10);
        }

        // Plot curve (simplified)
        ctx.strokeStyle = '#007bff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        let currentTemp = initialTemp;
        let currentQ = 0;
        let startY = canvas.height - 50 - ((currentTemp + 273.15 - tempMinK) / tempRangeK) * (canvas.height - 100);
        let startX = 50 + (currentQ / qMax) * (canvas.width - 100);
        ctx.moveTo(startX, startY);

        // Solid heating
        if (currentTemp < material.solid.meltingPoint && finalTemp > currentTemp) {
            const endTemp = Math.min(material.solid.meltingPoint, finalTemp);
            const q = mass * material.solid.specificHeat * (endTemp - currentTemp);
            currentQ += q;
            currentTemp = endTemp;
            const x = 50 + (currentQ / qMax) * (canvas.width - 100);
            const y = canvas.height - 50 - ((currentTemp + 273.15 - tempMinK) / tempRangeK) * (canvas.height - 100);
            ctx.lineTo(x, y);
        }

        // Melting
        if (currentTemp === material.solid.meltingPoint && finalTemp > material.solid.meltingPoint) {
            const q = mass * material.solid.latentHeat;
            currentQ += q;
            const x = 50 + (currentQ / qMax) * (canvas.width - 100);
            ctx.lineTo(x, startY);
            actualState = 'liquid';
        }

        // Liquid heating
        if (currentTemp < material.liquid.boilingPoint && finalTemp > currentTemp) {
            const endTemp = Math.min(material.liquid.boilingPoint, finalTemp);
            const q = mass * material.liquid.specificHeat * (endTemp - currentTemp);
            currentQ += q;
            currentTemp = endTemp;
            const x = 50 + (currentQ / qMax) * (canvas.width - 100);
            const y = canvas.height - 50 - ((currentTemp + 273.15 - tempMinK) / tempRangeK) * (canvas.height - 100);
            ctx.lineTo(x, y);
        }

        // Boiling
        if (currentTemp === material.liquid.boilingPoint && finalTemp > material.liquid.boilingPoint) {
            const q = mass * material.liquid.latentHeat;
            currentQ += q;
            const x = 50 + (currentQ / qMax) * (canvas.width - 100);
            const boilingY = canvas.height - 50 - ((material.liquid.boilingPoint + 273.15 - tempMinK) / tempRangeK) * (canvas.height - 100);
            ctx.moveTo(50 + ((currentQ - q) / qMax) * (canvas.width - 100), boilingY);
            ctx.lineTo(x, boilingY);
            actualState = 'gas';
        }

        // Gas heating
        if (finalTemp > currentTemp) {
            const q = mass * material.gas.specificHeat * (finalTemp - currentTemp);
            currentQ += q;
            const x = 50 + (currentQ / qMax) * (canvas.width - 100);
            const y = canvas.height - 50 - ((finalTemp + 273.15 - tempMinK) / tempRangeK) * (canvas.height - 100);
            ctx.lineTo(x, y);
        }

        ctx.stroke();
    }

    // Calculate accuracy
    function calculateAccuracy() {
        let accuracy = 0;
        const qMatch = (predictedQ === 'low' && actualQ < 10000) || (predictedQ === 'medium' && actualQ >= 10000 && actualQ < 100000) || (predictedQ === 'high' && actualQ >= 100000);
        if (qMatch) accuracy += 50;
        if (predictedState === actualState) accuracy += 50;
        accuracyDisplay.textContent = `Accuracy: ${accuracy}%`;
    }

    // Export PDF
    if (exportBtn) {
        exportBtn.addEventListener('click', () => {
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF();
            pdf.text('Heat Transfer Game Results', 20, 20);
            pdf.text(`Material: ${materialSelect.value}`, 20, 40);
            pdf.text(`Mass: ${document.getElementById('mass').value} kg`, 20, 50);
            pdf.text(`Initial Temp: ${document.getElementById('initialTemp').value}°C`, 20, 60);
            pdf.text(`Final Temp: ${document.getElementById('finalTemp').value}°C`, 20, 70);
            pdf.text(`Actual Q: ${actualQ.toFixed(0)} J`, 20, 80);
            pdf.text(`Predicted Q: ${predictedQ}`, 20, 90);
            pdf.text(`Actual State: ${actualState}`, 20, 100);
            pdf.text(`Predicted State: ${predictedState}`, 20, 110);
            pdf.text(`Accuracy: ${accuracyDisplay.textContent}`, 20, 120);
            pdf.text(`Breakdown: ${heatBreakdown.join(' | ')}`, 20, 130, { maxWidth: 150 });
            if (canvas) pdf.addImage(canvas.toDataURL(), 'PNG', 20, 150, 150, 75);
            pdf.save('heat-transfer-results.pdf');
        });
    }

    // Restart
    if (restartBtn) {
        restartBtn.addEventListener('click', () => {
            materialSelect.value = '';
            propertiesDiv.style.display = 'none';
            inputsSection.style.display = 'none';
            calculatorSection.style.display = 'none';
            predictionsSection.style.display = 'none';
            resultsSection.style.display = 'none';
            calcExpression = '';
            const calcDisplay = document.getElementById('calc-display');
            if (calcDisplay) calcDisplay.value = '';
        });
    }
}

// Temperature page
function initTemperature() {
    const tempInput = document.getElementById('tempInput');
    const inputScale = document.getElementById('inputScale');
    const convertBtn = document.getElementById('convertBtn');
    const results = document.getElementById('results');
    const celsiusDisplay = document.getElementById('celsiusDisplay');
    const fahrenheitDisplay = document.getElementById('fahrenheitDisplay');
    const kelvinDisplay = document.getElementById('kelvinDisplay');
    const temp1 = document.getElementById('temp1');
    const temp2 = document.getElementById('temp2');
    const diffBtn = document.getElementById('diffBtn');
    const diffResults = document.getElementById('diffResults');
    const diffCelsius = document.getElementById('diffCelsius');
    const diffFahrenheit = document.getElementById('diffFahrenheit');
    const diffKelvin = document.getElementById('diffKelvin');
    const restartBtn = document.getElementById('restartBtn');
    const restartDiffBtn = document.getElementById('restartDiffBtn');
    const diffScale = document.getElementById('diffScale');

    // Conversion functions
    function celsiusToFahrenheit(c) { return (c * 9/5) + 32; }
    function celsiusToKelvin(c) { return c + 273.15; }
    function fahrenheitToCelsius(f) { return (f - 32) * 5/9; }
    function fahrenheitToKelvin(f) { return (f - 32) * 5/9 + 273.15; }
    function kelvinToCelsius(k) { return k - 273.15; }
    function kelvinToFahrenheit(k) { return (k - 273.15) * 9/5 + 32; }

    // Convert
    convertBtn.addEventListener('click', function() {
        const temp = parseFloat(tempInput.value);
        const scale = inputScale.value;
        let celsius, fahrenheit, kelvin;

        if (scale === 'celsius') {
            celsius = temp;
            fahrenheit = celsiusToFahrenheit(temp);
            kelvin = celsiusToKelvin(temp);
        } else if (scale === 'fahrenheit') {
            celsius = fahrenheitToCelsius(temp);
            fahrenheit = temp;
            kelvin = fahrenheitToKelvin(temp);
        } else if (scale === 'kelvin') {
            celsius = kelvinToCelsius(temp);
            fahrenheit = kelvinToFahrenheit(temp);
            kelvin = temp;
        }

        celsiusDisplay.textContent = `Celsius: ${celsius.toFixed(2)} °C`;
        fahrenheitDisplay.textContent = `Fahrenheit: ${fahrenheit.toFixed(2)} °F`;
        kelvinDisplay.textContent = `Kelvin: ${kelvin.toFixed(2)} K`;
        results.style.display = 'block';
    });

    // Calculate ΔT
    diffBtn.addEventListener('click', function() {
        const t1 = parseFloat(temp1.value);
        const t2 = parseFloat(temp2.value);
        const deltaT = t2 - t1;
        const scale = diffScale.value;

        let deltaCelsius, deltaFahrenheit, deltaKelvin;

        if (scale === 'celsius') {
            deltaCelsius = deltaT;
            deltaFahrenheit = deltaT * 9/5;
            deltaKelvin = deltaT;
        } else if (scale === 'fahrenheit') {
            deltaCelsius = deltaT * 5/9;
            deltaFahrenheit = deltaT;
            deltaKelvin = deltaT * 5/9;
        } else if (scale === 'kelvin') {
            deltaCelsius = deltaT;
            deltaFahrenheit = deltaT * 9/5;
            deltaKelvin = deltaT;
        }

        diffCelsius.textContent = `ΔT in Celsius: ${deltaCelsius.toFixed(2)} °C`;
        diffFahrenheit.textContent = `ΔT in Fahrenheit: ${deltaFahrenheit.toFixed(2)} °F`;
        diffKelvin.textContent = `ΔT in Kelvin: ${deltaKelvin.toFixed(2)} K`;
        diffResults.style.display = 'block';
        restartDiffBtn.style.display = 'inline-block';
    });

    // Restart
    restartBtn.addEventListener('click', function() {
        tempInput.value = '0';
        inputScale.value = 'celsius';
        temp1.value = '0';
        temp2.value = '100';
        diffScale.value = 'celsius';
        results.style.display = 'none';
        diffResults.style.display = 'none';
        restartDiffBtn.style.display = 'none';
        calcExpression = '';
        const calcDisplay = document.getElementById('calc-display');
        if (calcDisplay) calcDisplay.value = '';
    });

    // Restart ΔT
    restartDiffBtn.addEventListener('click', function() {
        temp1.value = '0';
        temp2.value = '100';
        diffScale.value = 'celsius';
        diffResults.style.display = 'none';
        restartDiffBtn.style.display = 'none';
    });
}

// Thermal Expansion page
function initThermalExpansion() {
    const materialSelect = document.getElementById('material');
    const inputsSection = document.getElementById('inputs');
    const calculateBtn = document.getElementById('calculateBtn');
    const linearDisplay = document.getElementById('linearDisplay');
    const areaDisplay = document.getElementById('areaDisplay');
    const volumeDisplay = document.getElementById('volumeDisplay');

    const materials = {
        steel: { alpha: 12e-6, name: 'Steel' },
        aluminum: { alpha: 23e-6, name: 'Aluminum' },
        copper: { alpha: 17e-6, name: 'Copper' },
        glass: { alpha: 9e-6, name: 'Glass' },
        mercury: { alpha: 61e-6, name: 'Mercury' }
    };

    materialSelect.addEventListener('change', function() {
        if (this.value) {
            const material = this.value;
            const alpha = materials[material].alpha;
            document.getElementById('prop-text').innerHTML = `Coefficient of Linear Expansion (α): ${alpha} /K`;
            document.getElementById('properties').style.display = 'block';
            inputsSection.style.display = 'block';
            document.getElementById('calculator').style.display = 'block';
        } else {
            document.getElementById('properties').style.display = 'none';
            inputsSection.style.display = 'none';
            document.getElementById('calculator').style.display = 'none';
        }
    });

    calculateBtn.addEventListener('click', function() {
        const material = materialSelect.value;
        const L0 = parseFloat(document.getElementById('length').value);
        const A0 = parseFloat(document.getElementById('area').value);
        const V0 = parseFloat(document.getElementById('volume').value);
        const deltaT = parseFloat(document.getElementById('deltaT').value);

        const alpha = materials[material].alpha;

        const deltaL = alpha * L0 * deltaT;
        const deltaA = 2 * alpha * A0 * deltaT;
        const deltaV = 3 * alpha * V0 * deltaT;

        linearDisplay.textContent = `ΔL: ${deltaL} m`;
        areaDisplay.textContent = `ΔA: ${deltaA} m²`;
        volumeDisplay.textContent = `ΔV: ${deltaV} m³`;
        document.getElementById('results').style.display = 'block';
    });

    const restartBtn = document.getElementById('restartBtn');
    restartBtn.addEventListener('click', function() {
        materialSelect.value = '';
        document.getElementById('properties').style.display = 'none';
        inputsSection.style.display = 'none';
        document.getElementById('calculator').style.display = 'none';
        document.getElementById('results').style.display = 'none';
        calcExpression = '';
        const calcDisplay = document.getElementById('calc-display');
        if (calcDisplay) calcDisplay.value = '';
    });
}

// Zeroth Law page
function initZerothLaw() {
    const pressureInput = document.getElementById('pressure');
    const volumeChangeInput = document.getElementById('volumeChange');
    const calculateBtn = document.getElementById('calculateBtn');
    const workDisplay = document.getElementById('workDisplay');

    calculateBtn.addEventListener('click', function() {
        const P = parseFloat(pressureInput.value);
        const deltaV = parseFloat(volumeChangeInput.value);
        const W = P * deltaV;

        workDisplay.textContent = `W: ${W.toFixed(2)} J`;
        document.getElementById('results').style.display = 'block';
    });

    const restartBtn = document.getElementById('restartBtn');
    restartBtn.addEventListener('click', function() {
        pressureInput.value = '101325';
        volumeChangeInput.value = '0.001';
        document.getElementById('results').style.display = 'none';
        calcExpression = '';
        const calcDisplay = document.getElementById('calc-display');
        if (calcDisplay) calcDisplay.value = '';
    });
}

// Heat Transfer page
function initHeatTransfer() {
    const numStagesInput = document.getElementById('numStages');
    const stagesContainer = document.getElementById('stagesContainer');
    const calculateBtn = document.getElementById('calculateBtn');
    const results = document.getElementById('results');
    const rateDisplay = document.getElementById('rateDisplay');
    const formulaDisplay = document.getElementById('formulaDisplay');
    const restartBtn = document.getElementById('restartBtn');

    const materials = {
        copper: { k: 385, name: 'Copper' },
        aluminum: { k: 205, name: 'Aluminum' },
        steel: { k: 50, name: 'Steel' },
        glass: { k: 1.4, name: 'Glass' },
        wood: { k: 0.12, name: 'Wood' },
        air: { k: 0.026, name: 'Air' },
        insulation: { k: 0.04, name: 'Insulation' }
    };

    document.getElementById('calculator').style.display = 'block';

    numStagesInput.addEventListener('input', function() {
        const numStages = parseInt(this.value);
        stagesContainer.innerHTML = '';
        for (let i = 1; i <= numStages; i++) {
            const stageDiv = document.createElement('div');
            stageDiv.className = 'control-group';
            stageDiv.innerHTML = `
                <label for="material${i}"><i class="fas fa-atom"></i> Stage ${i} Material:</label>
                <select id="material${i}">
                    <option value="">Select material</option>
                    ${Object.keys(materials).map(key => `<option value="${key}">${materials[key].name}</option>`).join('')}
                </select>
                <p id="kDisplay${i}">k: -- W/m·K</p>
                <label for="thickness${i}"><i class="fas fa-ruler"></i> Thickness (m):</label>
                <input type="number" id="thickness${i}" min="0" step="0.001" value="0.01">
                <p id="rDisplay${i}">R${i}: -- K·m²/W</p>
            `;
            stagesContainer.appendChild(stageDiv);

            document.getElementById(`material${i}`).addEventListener('change', function() {
                const material = this.value;
                const kDisplay = document.getElementById(`kDisplay${i}`);
                if (material) {
                    kDisplay.textContent = `k: ${materials[material].k} W/m·K`;
                } else {
                    kDisplay.textContent = 'k: -- W/m·K';
                }
            });
        }
    });

    numStagesInput.dispatchEvent(new Event('input'));

    calculateBtn.addEventListener('click', function() {
        const numStages = parseInt(numStagesInput.value);
        const area = parseFloat(document.getElementById('area').value);
        const deltaT = parseFloat(document.getElementById('deltaT').value);

        let R_total = 0;
        for (let i = 1; i <= numStages; i++) {
            const material = document.getElementById(`material${i}`).value;
            const thickness = parseFloat(document.getElementById(`thickness${i}`).value);
            const rDisplay = document.getElementById(`rDisplay${i}`);
            if (material && thickness > 0) {
                const k = materials[material].k;
                const R = thickness / (k * area);
                rDisplay.textContent = `R${i}: ${R.toFixed(4)} K·m²/W`;
                R_total += R;
            } else {
                rDisplay.textContent = `R${i}: -- K·m²/W`;
            }
        }

        const rDisplayTotal = document.getElementById('rDisplay');
        rDisplayTotal.textContent = `R_total: ${R_total.toFixed(4)} K·m²/W`;
        const rate = deltaT / R_total;
        rateDisplay.textContent = `Q/t: ${rate.toFixed(2)} W`;
        formulaDisplay.textContent = `Formula: Q/t = ΔT / R_total`;
        results.style.display = 'block';
    });

    restartBtn.addEventListener('click', function() {
        numStagesInput.value = '2';
        numStagesInput.dispatchEvent(new Event('input'));
        document.getElementById('area').value = '1';
        document.getElementById('deltaT').value = '10';
        results.style.display = 'none';
        calcExpression = '';
        const calcDisplay = document.getElementById('calc-display');
        if (calcDisplay) calcDisplay.value = '';
    });
}