

// Genotype Rule Engine
function runGenotypeCheck() {
    const userGeno = document.getElementById('user-genotype').value;
    const partnerGeno = document.getElementById('partner-genotype').value;
    
    // Sort them alphabetically to reduce the number of combinations we need to check
    const pair = [userGeno, partnerGeno].sort().join('-'); 
    
    const modal = document.getElementById('genotype-modal');
    const matchText = document.getElementById('geno-match-text');
    const adviceEl = document.getElementById('geno-advice');
    const icon = document.getElementById('geno-icon');

    let result = { status: "", advice: "", color: "" };

    // The Logic Rules
    const compatibilityRules = {
        "AA-AA": { status: "COMPATIBLE", color: "#00ffaa", advice: "Excellent match. All offspring will likely be AA." },
        "AA-AS": { status: "COMPATIBLE", color: "#00ffaa", advice: "Safe match. There is a 50% chance of AA and 50% chance of AS offspring." },
        "AA-AC": { status: "COMPATIBLE", color: "#00ffaa", advice: "Safe match. Offspring may be AA or AC (carriers), but not SS." },
        "AA-SS": { status: "COMPATIBLE", color: "#ffcc00", advice: "Medical caution: All offspring will be AS (carriers). Genetic counseling recommended." },
        "AS-AS": { status: "HIGH RISK", color: "#ff4757", advice: "Dangerous match. 25% chance of offspring having Sickle Cell (SS). Counseling strongly advised." },
        "AS-SS": { status: "CRITICAL RISK", color: "#ff4757", advice: "Very Dangerous match. 50% chance of offspring having SS. High risk of health complications." },
        "SS-SS": { status: "CRITICAL RISK", color: "#ff4757", advice: "Not recommended. 100% chance of offspring having Sickle Cell (SS)." },
        "AS-AC": { status: "RISK DETECTED", color: "#ffcc00", advice: "Possible risk. Offspring could be SC (a variant of sickle cell disease). Consult a doctor." }
    };

    // Get result from rules or use a default "Check Doctor"
    const finalResult = compatibilityRules[pair] || { status: "CONSULT DOCTOR", color: "#ffcc00", advice: "This combination requires expert genetic analysis." };

    // Update UI
    matchText.innerText = finalResult.status;
    matchText.style.color = finalResult.color;
    adviceEl.innerText = finalResult.advice;
    adviceEl.style.borderLeftColor = finalResult.color;
    icon.style.color = finalResult.color;
    
    // Show Modal
    modal.classList.remove('hidden');
}

function closeGenoModal() {
    document.getElementById('genotype-modal').classList.add('hidden');
}