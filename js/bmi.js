/* =========================================
   BMI MODULE LOGIC
   ========================================= */

function runBMICalculation() {
    const weight = parseFloat(document.getElementById('bmi-weight').value);
    const height = parseFloat(document.getElementById('bmi-height').value);
    
    // Get Modal Elements
    const modal = document.getElementById('bmi-modal');
    const scoreEl = document.getElementById('modal-bmi-score');
    const statusEl = document.getElementById('modal-bmi-status');
    const adviceEl = document.getElementById('modal-bmi-advice');
    
    // Common icon style
    const iconStyle = "margin-right: 10px;";

    if (weight > 0 && height > 0) {
        // --- SUCCESS PATH ---
        const bmi = (weight / (height * height)).toFixed(1);
        let status = "";
        let advice = "";
        let color = "#00ffff"; // Default Cyan

        if (bmi < 18.5) {
            status = "Underweight";
            advice = `<i class="fas fa-lightbulb" style="${iconStyle}"></i>Your BMI is low. Ensure you're eating balanced meals with enough protein and healthy fats.`;
            color = "#ffcc00"; 
        } else if (bmi >= 18.5 && bmi <= 24.9) {
            status = "Healthy Weight";
            advice = `<i class="fas fa-check-circle" style="${iconStyle}"></i>Excellent! You are within the healthy range. Continue your current lifestyle and stay hydrated.`;
            color = "#00ffaa"; 
        } else if (bmi >= 25 && bmi <= 29.9) {
            status = "Overweight";
            advice = `<i class="fas fa-walking" style="${iconStyle}"></i>You are slightly above the healthy range. Try incorporating 30 minutes of light exercise daily.`;
            color = "#ffcc00"; 
        } else {
            status = "Obese";
            advice = `<i class="fas fa-exclamation-triangle" style="${iconStyle}"></i>High BMI detected. Prioritize whole foods and consult a campus health professional.`;
            color = "#ff4757"; 
        }

        // Update Modal for Success
        scoreEl.innerText = bmi;
        scoreEl.style.fontSize = "4rem";
        scoreEl.style.color = color;
        scoreEl.style.textShadow = `0 0 20px ${color}`;
        
        statusEl.innerText = status;
        statusEl.style.color = color;
        
        adviceEl.innerHTML = advice;
        adviceEl.style.borderLeftColor = color;

    } else {
        // --- ERROR PATH ---
        scoreEl.innerText = "Oops!";
        scoreEl.style.fontSize = "3rem";
        scoreEl.style.color = "#ff4757"; // Danger Red
        scoreEl.style.textShadow = "none"; 
        
        statusEl.innerText = "INVALID INPUT";
        statusEl.style.color = "#ff4757";
        
        adviceEl.innerHTML = `<i class="fas fa-times-circle" style="${iconStyle}"></i>Please enter valid positive numbers for your <b>Weight (kg)</b> and <b>Height (m)</b>.`;
        adviceEl.style.borderLeftColor = "#ff4757";
    }

    // Show the modal
    modal.classList.remove('hidden');
}

// --- CRITICAL: THE CLOSE FUNCTION ---
function closeBMIModal() {
    const modal = document.getElementById('bmi-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}