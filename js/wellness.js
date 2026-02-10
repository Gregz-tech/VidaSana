// Wellness Logic - Updated with Professional Icons
function runWellnessCheck() {
    const stress = parseInt(document.getElementById('stress-level').value);
    const sleep = parseFloat(document.getElementById('sleep-hours').value);
    
    const modal = document.getElementById('wellness-modal');
    const statusText = document.getElementById('wellness-status-text');
    const adviceEl = document.getElementById('wellness-advice');
    const icon = document.getElementById('wellness-icon');

    let status = "BALANCED";
    // Default Icon Style
    const iconStyle = "margin-right: 10px;";
    
    // Default balanced state
    let advice = `<i class="fas fa-check-circle" style="${iconStyle}"></i>Your patterns look healthy. Keep maintaining a good balance between study and rest.`;
    let color = "#00ffaa"; // Green

    // Rule-Based Logic
    if (stress >= 4 && sleep < 5) {
        // SCENARIO 1: BURNOUT RISK
        status = "HIGH STRESS RISK";
        color = "#ff4757"; // Red
        // Fire icon represents burnout
        advice = `<i class="fas fa-fire-alt" style="${iconStyle}"></i><b>Warning:</b> High stress combined with low sleep is a sign of burnout. Try the Pomodoro technique for studies and prioritize 7+ hours of sleep tonight.`;
        
    } else if (stress >= 4) {
        // SCENARIO 2: HIGH STRESS ONLY
        status = "ELEVATED STRESS";
        color = "#ffcc00"; // Yellow
        // Wind icon suggests breathing/calmness
        advice = `<i class="fas fa-wind" style="${iconStyle}"></i>Your stress is high. Try short 5-minute deep breathing breaks between lectures and stay hydrated.`;
        
    } else if (sleep < 5) {
        // SCENARIO 3: LOW SLEEP ONLY
        status = "SLEEP DEPRIVATION";
        color = "#ffcc00"; // Yellow
        // Bed icon for sleep advice
        advice = `<i class="fas fa-bed" style="${iconStyle}"></i>Your sleep is low. Sleep is fuel for your brain. Avoid caffeine late in the evening to improve your rest quality.`;
    }

    // Update UI
    statusText.innerText = status;
    statusText.style.color = color;
    
    // Use innerHTML for icons
    adviceEl.innerHTML = advice;
    adviceEl.style.borderLeftColor = color;
    
    // Update the Big Header Icon based on status
    icon.style.color = color;
    // If stress is high, show brain icon, otherwise show spa icon
    icon.className = stress >= 4 ? "fas fa-brain" : "fas fa-spa";
    
    modal.classList.remove('hidden');
}

function closeWellnessModal() {
    document.getElementById('wellness-modal').classList.add('hidden');
}