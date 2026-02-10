function runBloodCheck() {
    const recipient = document.getElementById('recipient-blood').value;
    const donor = document.getElementById('donor-blood').value;
    const modal = document.getElementById('blood-modal');
    
    // Logic Table
    const compatibility = {
        "A+": ["A+", "A-", "O+", "O-"],
        "A-": ["A-", "O-"],
        "B+": ["B+", "B-", "O+", "O-"],
        "B-": ["B-", "O-"],
        "AB+": ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"], // Universal Recipient
        "AB-": ["A-", "B-", "AB-", "O-"],
        "O+": ["O+", "O-"],
        "O-": ["O-"] // Universal Donor only receives O-
    };

    const isCompatible = compatibility[recipient].includes(donor);
    const matchText = document.getElementById('blood-match-text');
    const adviceEl = document.getElementById('blood-advice');
    const icon = document.getElementById('blood-icon');
    
    // Style for the small icon inside the text
    const iconStyle = "margin-right: 10px;";

    if (isCompatible) {
        matchText.innerText = "COMPATIBLE";
        matchText.style.color = "#00ffaa";
        
        // Big Header Icon
        icon.style.color = "#00ffaa";
        icon.className = "fas fa-check-circle";
        
        // Professional Text with Icon
        adviceEl.innerHTML = `<i class="fas fa-hand-holding-medical" style="${iconStyle}"></i>Safe match. <b>${donor}</b> blood can be safely transfused to a <b>${recipient}</b> recipient.`;
        adviceEl.style.borderLeftColor = "#00ffaa";
    } else {
        matchText.innerText = "INCOMPATIBLE";
        matchText.style.color = "#ff4757";
        
        // Big Header Icon
        icon.style.color = "#ff4757";
        icon.className = "fas fa-ban"; 
        
        // Professional Text with Icon
        adviceEl.innerHTML = `<i class="fas fa-exclamation-triangle" style="${iconStyle}"></i>High Risk. <b>${donor}</b> blood cannot be given to a <b>${recipient}</b> recipient due to antigen-antibody reactions.`;
        adviceEl.style.borderLeftColor = "#ff4757";
    }

    modal.classList.remove('hidden');
}

function closeBloodModal() {
    document.getElementById('blood-modal').classList.add('hidden');
}