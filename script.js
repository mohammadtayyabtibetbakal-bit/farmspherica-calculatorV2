/* ==========================================================================
   Water Savings Calculator - Core Logic Script
   ========================================================================== */

// 1. Preset per-plant water values in Liters (approximate lifetime usage)
const waterPresets = {
    lettuce: 25,
    tomato: 70,
    strawberry: 40,
    basil: 30
};

// 2. DOM Elements Cache
const cropSelect = document.getElementById('cropSelect');
const plantCountInput = document.getElementById('plantCount');
const soilValueDisplay = document.getElementById('soilValue');
const hydroValueDisplay = document.getElementById('hydroValue');
const savedValueDisplay = document.getElementById('savedValue');
const soilBar = document.getElementById('soilBar');
const hydroBar = document.getElementById('hydroBar');
const punchline = document.getElementById('punchline');

// 3. Calculation & UI Update Function
function calculateSavings() {
    const selectedCrop = cropSelect.value;
    const plantCount = parseInt(plantCountInput.value) || 0;

    // Reset UI state if user leaves input empty or enters invalid counts
    if (plantCount <= 0) {
        soilValueDisplay.textContent = '0 L';
        hydroValueDisplay.textContent = '0 L';
        savedValueDisplay.textContent = '0 L';
        soilBar.style.width = '0%';
        hydroBar.style.width = '0%';
        punchline.innerHTML = "🌱 Ready to start counting drops?";
        return;
    }

    // Mathematical Calculations
    const waterPerPlantSoil = waterPresets[selectedCrop];
    const totalSoilWater = waterPerPlantSoil * plantCount;
    
    // Hydroponics saves roughly 90%, meaning it uses 10% of traditional soil methods
    const totalHydroWater = Math.round(totalSoilWater * 0.1); 
    const totalSavedWater = totalSoilWater - totalHydroWater;

    // Dynamic Punchline Fact: Average person drinks ~2.5 Liters of water daily
    const daysOfDrinkingWater = Math.round(totalSavedWater / 2.5);

    // Update Text Elements in DOM
    soilValueDisplay.textContent = `${totalSoilWater.toLocaleString()} L`;
    hydroValueDisplay.textContent = `${totalHydroWater.toLocaleString()} L`;
    savedValueDisplay.textContent = `${totalSavedWater.toLocaleString()} L`;

    // Update Visual Div Bars (Soil sits at max 100%, Hydro takes up 10% space comparatively)
    soilBar.style.width = '100%';
    hydroBar.style.width = '10%';

    // Inject Punchline Fact dynamically
    punchline.innerHTML = `💧 That’s enough drinking water for <strong>${daysOfDrinkingWater.toLocaleString()} days!</strong>`;
}

// 4. Event Listeners for Real-Time UI updates
cropSelect.addEventListener('change', calculateSavings);
plantCountInput.addEventListener('input', calculateSavings);

// 5. Run initial execution to calculate default states upon page load
document.addEventListener('DOMContentLoaded', calculateSavings);