let currentUserRole = null; // 'student', 'staff', or 'visitor'

// ==========================================
// 1. NAVIGATION LOGIC
// ==========================================

// When Student or Staff button is clicked
function selectRole(role) {
    currentUserRole = role;
    
    // 1. Hide Landing
    const landing = document.getElementById('landing-view');
    landing.classList.add('animate__fadeOut');
    
    setTimeout(() => {
        landing.classList.add('hidden');
        landing.classList.remove('animate__fadeOut');
        
        // 2. Show Auth Screen
        const authView = document.getElementById('auth-view');
        authView.classList.remove('hidden');
        authView.querySelector('.glass-card-large').classList.add('animate__fadeInUp');
        
        // 3. Customize Text
        const title = role === 'student' ? 'Student Portal' : 'Staff Portal';
        document.getElementById('auth-title').innerText = title;
    }, 500);
}

// When Visitor button is clicked
function enterAsVisitor() {
    currentUserRole = 'visitor';
    
    // 1. Hide Landing
    document.getElementById('landing-view').classList.add('hidden');
    
    // 2. Show Dashboard directly
    showDashboard();
}

function goBackToLanding() {
    // 1. Hide the Dashboard (CRITICAL STEP)
    document.getElementById('dashboard-view').classList.add('hidden');
    
    // 2. Hide the Login/Register Forms (just in case)
    document.getElementById('auth-view').classList.add('hidden');

    // 3. Show the Landing View
    const landing = document.getElementById('landing-view');
    landing.classList.remove('hidden');
    
    // 4. Reset Animation so it looks fresh
    landing.classList.remove('animate__fadeInUp');
    void landing.offsetWidth; // Trigger reflow to restart animation
    landing.classList.add('animate__fadeInUp');
}

// ==========================================
// 2. AUTH SCREEN LOGIC (Toggle Login/Register)
// ==========================================

function toggleAuth(type) {
    const loginForm = document.getElementById('login-form');
    const regForm = document.getElementById('register-form');
    const btnLogin = document.getElementById('btn-login');
    const btnRegister = document.getElementById('btn-register');

    if (type === 'login') {
        loginForm.classList.remove('hidden');
        regForm.classList.add('hidden');
        btnLogin.classList.add('active');
        btnRegister.classList.remove('active');
    } else {
        loginForm.classList.add('hidden');
        regForm.classList.remove('hidden');
        btnLogin.classList.remove('active');
        btnRegister.classList.add('active');
    }
}

// ==========================================
// 3. DASHBOARD LOGIC
// ==========================================

function showDashboard() {
    const dashboard = document.getElementById('dashboard-view');
    const authView = document.getElementById('auth-view');
    
    // Hide Auth
    authView.classList.add('hidden');
    
    // Show Dashboard
    dashboard.classList.remove('hidden');
    dashboard.classList.add('animate__fadeIn');

    // Custom Greeting
    const greeting = currentUserRole === 'visitor' ? 'Welcome, Visitor' : 'Welcome Back!';
    document.getElementById('user-greeting').innerText = greeting;

    // HIDE History button for Visitors
    const historyCard = document.getElementById('history-card');
    if (currentUserRole === 'visitor') {
        historyCard.style.display = 'none';
    } else {
        historyCard.style.display = 'flex'; // Show for logged-in users
    }
}

function logout() {
    // Reset everything
    document.getElementById('dashboard-view').classList.add('hidden');
    document.getElementById('landing-view').classList.remove('hidden');
    currentUserRole = null;
}

// Placeholder functions for future Backend connection
function performLogin() {
    // We will connect this to Node.js later
    console.log("Login clicked for " + currentUserRole);
    showDashboard(); // Simulate success
}
function performRegister() {
    const name = document.getElementById('reg-name').value;
    const email = document.getElementById('reg-email').value;
    const dept = document.getElementById('reg-dept').value;
    const pass = document.getElementById('reg-pass').value;
    const confirmPass = document.getElementById('reg-confirm-pass').value;

    // 1. Basic Validation
    if (!name || !email || !pass || !confirmPass) {
        alert("Please fill in all fields.");
        return;
    }

    // 2. Password Match Check
    if (pass !== confirmPass) {
        // Using a professional icon in the alert would be better later, 
        // but for now, we ensure the logic stops here.
        alert("Passwords do not match. Please try again.");
        return;
    }

    // 3. Success Path (Placeholder for Backend)
    console.log("Registration attempt:", { name, email, dept });
    alert("Account created successfully! Please log in.");
    toggleAuth('login'); // Switch user back to login form automatically
}

function openModule(moduleName) {
    console.log("Opening module: " + moduleName);
    // Logic to open specific tools coming next...
}


// Function to open specific modules from the Dashboard
function openModule(moduleName) {
    if (moduleName === 'history' && currentUserRole === 'visitor') {
        alert("Visitors cannot save or view history. Please register to use this feature.");
        return;
    }

    document.getElementById('dashboard-view').classList.add('hidden');
    const targetModule = document.getElementById(`${moduleName}-view`);
    
    if (moduleName === 'history') {
        renderHistory();
    }
    
    if(targetModule) {
        targetModule.classList.remove('hidden');
        targetModule.querySelector('.glass-card-large').classList.add('animate__fadeInUp');
    }
}

// Mock Data for History (This will be replaced by MySQL data later)
const mockHistory = [
    { type: 'BMI', date: '2026-02-05', result: '24.2 (Healthy)' },
    { type: 'Genotype', date: '2026-02-06', result: 'AA + AS (Safe)' }
];

function renderHistory() {
    const list = document.getElementById('history-list');
    list.innerHTML = ""; // Clear existing

    if (mockHistory.length === 0) {
        list.innerHTML = '<div class="empty-state">No records found.</div>';
        return;
    }

    mockHistory.forEach(item => {
        list.innerHTML += `
            <div class="history-item">
                <div class="history-info">
                    <h4>${item.type} Check</h4>
                    <span>${item.date}</span>
                </div>
                <div class="history-result">${item.result}</div>
            </div>
        `;
    });
}

// Function to return to the Dashboard
function backToDashboard() {
    document.querySelectorAll('.module-view').forEach(view => view.classList.add('hidden'));
    document.getElementById('dashboard-view').classList.remove('hidden');
}


// --- PROFILE MODAL FUNCTIONS ---

function openProfile() {
    const modal = document.getElementById('profile-modal');
    
    // In the future, these will be populated with real data from your MySQL database
    // For now, we are using the hardcoded values in the HTML.
    
    if (modal) {
        modal.classList.remove('hidden');
    }
}

function closeProfile() {
    const modal = document.getElementById('profile-modal');
    if (modal) {
        modal.classList.add('hidden');
    }
}

/* =========================================
   WELCOME SCREEN LOGIC
   ========================================= */

function showRoleSelection() {
    // Hide Welcome Screen
    const welcome = document.getElementById('welcome-view');
    welcome.classList.add('hidden');

    // Show Role Selection (Landing View)
    const landing = document.getElementById('landing-view');
    landing.classList.remove('hidden');
    
    // Refresh Animation
    landing.classList.remove('animate__fadeInUp');
    void landing.offsetWidth; 
    landing.classList.add('animate__fadeInUp');
}

function backToWelcome() {
    // Hide Role Selection
    document.getElementById('landing-view').classList.add('hidden');
    
    // Show Welcome Screen
    const welcome = document.getElementById('welcome-view');
    welcome.classList.remove('hidden');
    welcome.classList.add('animate__fadeIn');
}

/* =========================================
   INTELLIGENT CONTENT ROTATOR
   ========================================= */

const healthMessages = [
    '"Your health is your greatest wealth. Monitor, cherish, and improve it."',
    '“Comprehensive Health Screening: BMI, Genotype Compatibility, and Wellness Analytics.”',
    '“Empowering the FUHSI Community through Preventive Digital Health.”',
    '“Secure Health Intelligence: Effortlessly track and monitor your medical history.”',
    '“Evidence-Based Guidance: Data-driven insights for an optimized campus lifestyle.”'
];

let messageIndex = 0;

function rotateHealthMessages() {
    const adviceEl = document.getElementById('animated-advice');
    if (!adviceEl) return;

    // 1. Start Fade Out
    adviceEl.classList.remove('animate__fadeIn');
    adviceEl.classList.add('animate__fadeOut');

    // 2. Wait for Fade Out to finish, then Change Text and Fade In
    setTimeout(() => {
        messageIndex = (messageIndex + 1) % healthMessages.length;
        adviceEl.innerText = healthMessages[messageIndex];
        
        adviceEl.classList.remove('animate__fadeOut');
        adviceEl.classList.add('animate__fadeIn');
    }, 1000); // This matches the standard animate.css duration
}

// Start the loop (Changes every 6 seconds)
setInterval(rotateHealthMessages, 6000);

let currentSelectedRole = ''; // Tracks Student, Staff, or Visitor

// 1. Role Selection Logic
function selectRole(role) {
    currentSelectedRole = role;
    
    if (role === 'visitor') {
        document.getElementById('visitor-warning-modal').classList.remove('hidden');
    } else {
        showAuthView(role);
    }
}

// 2. Visitor Specific Actions
function proceedAsVisitor() {
    document.getElementById('visitor-warning-modal').classList.add('hidden');
    // Direct entry to dashboard (Visitor Role)
    document.getElementById('landing-view').classList.add('hidden');
    document.getElementById('dashboard-view').classList.remove('hidden');
    document.getElementById('user-greeting').innerText = "Welcome, Visitor";
}

function closeVisitorWarning() {
    document.getElementById('visitor-warning-modal').classList.add('hidden');
}

// 3. Show Auth View and Hide/Show Specific Fields
function showAuthView(role) {
    document.getElementById('landing-view').classList.add('hidden');
    document.getElementById('auth-view').classList.remove('hidden');
    
    // Update Title
    const title = document.getElementById('auth-title');
    title.innerText = (role === 'visitor') ? "Visitor Portal" : `FUHSI ${role.charAt(0).toUpperCase() + role.slice(1)} Portal`;

    // Reset and Show relevant registration fields
    document.querySelectorAll('.role-specific-fields').forEach(div => div.classList.add('hidden'));
    
    if (role === 'student') document.getElementById('student-fields').classList.remove('hidden');
    if (role === 'staff') document.getElementById('staff-fields').classList.remove('hidden');
    if (role === 'visitor') document.getElementById('visitor-fields').classList.remove('hidden');
}

// 4. Visitor Toggle for School/Work
function toggleVisitorWorkFields() {
    const isStudent = document.getElementById('visitor-is-student').value;
    const schoolGroup = document.getElementById('visitor-school-group');
    const workGroup = document.getElementById('visitor-work-group');

    if (isStudent === 'yes') {
        schoolGroup.classList.remove('hidden');
        workGroup.classList.add('hidden');
    } else {
        schoolGroup.classList.add('hidden');
        workGroup.classList.remove('hidden');
    }
}

// --- NEW FUNCTION: Handle Visitor Registration ---
function registerAsVisitor() {
    // 1. Close the warning modal
    document.getElementById('visitor-warning-modal').classList.add('hidden');
    
    // 2. Open the Auth View specifically for Visitors
    // This reuses your existing logic that shows the "Occupation/School" fields
    showAuthView('visitor');
}