// Lifestyle & Habits Logic (Updated with Modern Icons)
function runLifestyleCheck() {
    const sleep = parseFloat(document.getElementById('life-sleep').value);
    const exercise = parseInt(document.getElementById('life-exercise').value);
    const water = parseFloat(document.getElementById('life-water').value);
    const meals = parseInt(document.getElementById('life-meals').value);

    // Get Modal Elements
    const modal = document.getElementById('lifestyle-modal');
    const statusText = document.getElementById('life-status-text');
    const adviceEl = document.getElementById('life-advice');
    const icon = document.getElementById('life-icon');

    // Simple Scoring Algorithm
    let score = 0;
    let advice = [];
    const iconStyle = 'margin-right: 10px; color: var(--accent);'; // Common style for icons

    // 1. Sleep Logic
    if (sleep >= 7 && sleep <= 9) score += 2;
    else if (sleep < 6) advice.push(`<i class="fas fa-bed" style="${iconStyle}"></i>Your sleep is too low. Aim for 7-8 hours.`);
    else advice.push(`<i class="fas fa-stopwatch" style="${iconStyle}"></i>Oversleeping can cause lethargy. Try to stick to 8 hours.`);

    // 2. Exercise Logic
    if (exercise >= 2) score += 2;
    else if (exercise === 1) score += 1;
    else advice.push(`<i class="fas fa-walking" style="${iconStyle}"></i>You are sedentary. Try just 20 mins of walking daily.`);

    // 3. Water Logic
    if (water >= 2.5) score += 2;
    else if (water >= 1.5) score += 1;
    else advice.push(`<i class="fas fa-tint" style="${iconStyle}"></i>Dehydration detected. Drink at least 3 liters of water.`);

    // 4. Meal Logic
    if (meals === 3) score += 2;
    else if (meals === 2) score += 1;
    else advice.push(`<i class="fas fa-utensils" style="${iconStyle}"></i>Irregular eating slows metabolism. Aim for 3 balanced meals.`);

    // Final Verdict
    let status = "";
    let color = "";

    if (score >= 7) {
        status = "EXCELLENT LIFESTYLE";
        color = "#00ffaa";
        if(advice.length === 0) advice.push(`<i class="fas fa-check-circle" style="${iconStyle}"></i>Perfect! Keep up these amazing habits.`);
    } else if (score >= 4) {
        status = "MODERATE / AVERAGE";
        color = "#ffcc00";
        advice.unshift(`<i class="fas fa-exclamation-circle" style="margin-right: 10px; color: #ffcc00;"></i>You are doing okay, but there is room for improvement:`);
    } else {
        status = "UNHEALTHY HABITS";
        color = "#ff4757";
        advice.unshift(`<i class="fas fa-exclamation-triangle" style="margin-right: 10px; color: #ff4757;"></i>Your current habits put you at risk. Please prioritize:`);
    }

    // Update UI
    statusText.innerText = status;
    statusText.style.color = color;
    // Use .join('<br><br>') for better spacing between points
    adviceEl.innerHTML = advice.join("<br><br>"); 
    adviceEl.style.borderLeftColor = color;
    icon.className = score >= 7 ? "fas fa-star" : "fas fa-heart-broken";
    icon.style.color = color;
    
    modal.classList.remove('hidden');
}

function closeLifestyleModal() {
    document.getElementById('lifestyle-modal').classList.add('hidden');
}