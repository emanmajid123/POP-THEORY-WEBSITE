
 // =================================
 // POP THEORY - MAIN JAVASCRIPT
 // =================================


// GET ALL ELEMENTS

const loginBtn = document.getElementById("loginBtn");
const getStartedBtn = document.getElementById("getStartedBtn");

const loginPopup = document.getElementById("loginPopup");
const signupPopup = document.getElementById("signupPopup");

const closeLogin = document.getElementById("closeLogin");
const closeSignup = document.getElementById("closeSignup");

const openSignup = document.getElementById("openSignup");
const openLogin = document.getElementById("openLogin");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");

const toggleLoginPassword = document.getElementById("toggleLoginPassword");
const toggleSignupPassword = document.getElementById("toggleSignupPassword");

const strengthBar = document.getElementById("strengthBar");
const strengthText = document.getElementById("strengthText");

const welcomePopup = document.getElementById("welcomePopup");
const welcomeName = document.getElementById("welcomeName");
const welcomeClose = document.getElementById("welcomeClose");
const navButtons = document.getElementById("navButtons");
// =================================
// OPEN AND CLOSE POPUPS
// =================================

// OPEN LOGIN

loginBtn.addEventListener("click", function() {
    loginPopup.classList.add("active");
});


// OPEN SIGNUP

getStartedBtn.addEventListener("click", function(event) {
    event.preventDefault();
    signupPopup.classList.add("active");
});


// CLOSE LOGIN

closeLogin.addEventListener("click", function() {
    loginPopup.classList.remove("active");
});


// CLOSE SIGNUP

closeSignup.addEventListener("click", function() {
    signupPopup.classList.remove("active");
});


// SWITCH TO SIGNUP

openSignup.addEventListener("click", function(event) {
    event.preventDefault();

    loginPopup.classList.remove("active");
    signupPopup.classList.add("active");
});


// SWITCH TO LOGIN

openLogin.addEventListener("click", function(event) {
    event.preventDefault();

    signupPopup.classList.remove("active");
    loginPopup.classList.add("active");
});


// =================================
// CLOSE POPUPS OUTSIDE CLICK
// =================================

loginPopup.addEventListener("click", function(event) {
    if (event.target === loginPopup) {
        loginPopup.classList.remove("active");
    }
});

signupPopup.addEventListener("click", function(event) {
    if (event.target === signupPopup) {
        signupPopup.classList.remove("active");
    }
});


// CLOSE ALL POPUPS WITH ESCAPE

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        loginPopup.classList.remove("active");
        signupPopup.classList.remove("active");
        welcomePopup.classList.remove("active");
    }

});
// =================================
// SHOW / HIDE PASSWORD
// =================================

// LOGIN PASSWORD

toggleLoginPassword.addEventListener("click", function() {

    if (loginPassword.type === "password") {
        loginPassword.type = "text";
        toggleLoginPassword.textContent = "Hide Password";
    } else {
        loginPassword.type = "password";
        toggleLoginPassword.textContent = "Show Password";
    }

});


// SIGNUP PASSWORD

toggleSignupPassword.addEventListener("click", function() {

    if (signupPassword.type === "password") {
        signupPassword.type = "text";
        toggleSignupPassword.textContent = "Hide Password";
    } else {
        signupPassword.type = "password";
        toggleSignupPassword.textContent = "Show Password";
    }

});


// =================================
// RESET PASSWORD VISIBILITY
// =================================

function resetPasswordVisibility() {

    loginPassword.type = "password";
    toggleLoginPassword.textContent = "Show Password";

    signupPassword.type = "password";
    toggleSignupPassword.textContent = "Show Password";

}


// =================================
// PASSWORD STRENGTH CHECKER
// =================================

signupPassword.addEventListener("input", function() {

    const password = signupPassword.value;

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const hasLength = password.length >= 8;

    const score = [
        hasUppercase,
        hasLowercase,
        hasNumber,
        hasSpecial,
        hasLength
    ].filter(Boolean).length;

    if (password.length === 0) {

        strengthBar.style.width = "0%";
        strengthText.textContent = "";

    } else if (score <= 2) {

        strengthBar.style.width = "25%";
        strengthText.textContent = "Weak Password";

    } else if (score <= 4) {

        strengthBar.style.width = "60%";
        strengthText.textContent = "Medium Password";

    } else {

        strengthBar.style.width = "100%";
        strengthText.textContent = "Strong Password";

    }

});



// =================================
// SAVE USER ACCOUNT
// =================================

signupForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = signupName.value.trim();
    const email = signupEmail.value.trim().toLowerCase();
    const password = signupPassword.value;

    const hasUppercase = /[A-Z]/.test(password);
    const hasLowercase = /[a-z]/.test(password);
    const hasNumber = /[0-9]/.test(password);
    const hasSpecial = /[^A-Za-z0-9]/.test(password);
    const hasLength = password.length >= 8;

    if (!name || !email || !password) {
        alert("Please fill in all fields.");
        return;
    }

    if (!hasLength || !hasUppercase || !hasLowercase || !hasNumber || !hasSpecial) {
        alert("Please create a strong password!");
        return;
    }

    // GET SAVED USERS

    let users = JSON.parse(localStorage.getItem("popTheoryUsers")) || [];

    // CHECK EXISTING EMAIL

    const existingUser = users.find(user => user.email === email);

    if (existingUser) {
        alert("This email is already registered. Please login.");
        return;
    }

    // SAVE NEW USER

    users.push({
        name: name,
        email: email,
        password: password
    });

    localStorage.setItem("popTheoryUsers", JSON.stringify(users));
    
    alert("Account created successfully! Please login.");

    signupForm.reset();

    strengthBar.style.width = "0%";
    strengthText.textContent = "";

    resetPasswordVisibility();

    signupPopup.classList.remove("active");
    loginPopup.classList.add("active");

    loginEmail.value = email;

});


// =================================
// LOGIN WITH SAVED ACCOUNT
// =================================

loginForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;

    const users = JSON.parse(localStorage.getItem("popTheoryUsers")) || [];

    const loggedInUser = users.find(user =>
        user.email === email && user.password === password
    );

    if (!loggedInUser) {
        alert("Incorrect email or password. Please try again.");
        return;
    }

    // SUCCESSFUL LOGIN

    localStorage.setItem("popTheoryCurrentUser", JSON.stringify({
        name: loggedInUser.name,
        email: loggedInUser.email
    }));

    // UPDATE NAVBAR AFTER LOGIN

    navButtons.innerHTML = `
        <span class="user-greeting">
            Hello, ${loggedInUser.name}!
        </span>

        <button class="login-btn" id="logoutBtn">
            Logout
        </button>
    `;

    document.getElementById("logoutBtn")
        .addEventListener("click", logoutUser);

    loginPopup.classList.remove("active");

    loginForm.reset();

    resetPasswordVisibility();

welcomeName.textContent = "Hello, " + loggedInUser.name + "!";
welcomePopup.classList.add("active");
});

// =================================
// WELCOME POPUP
// =================================

welcomeClose.addEventListener("click", function() {
    welcomePopup.classList.remove("active");
});


// CLOSE ON OUTSIDE CLICK

welcomePopup.addEventListener("click", function(event) {
    if (event.target === welcomePopup) {
        welcomePopup.classList.remove("active");
    }
});



// LOGOUT FUNCTION

function logoutUser() {

    localStorage.removeItem("popTheoryCurrentUser");

    navButtons.innerHTML = `
        <button class="login-btn" id="loginBtn">Login</button>

        <a href="#events" class="signup-btn" id="getStartedBtn">
            Get Started
        </a>
    `;

    document.getElementById("loginBtn").addEventListener("click", function() {
        loginPopup.classList.add("active");
    });

    document.getElementById("getStartedBtn").addEventListener("click", function() {
        signupPopup.classList.add("active");
    });

}

// =================================
// RESTORE LOGIN AFTER REFRESH
// =================================

function restoreLogin() {

    const savedUser = JSON.parse(
        localStorage.getItem("popTheoryCurrentUser")
    );

    if (!savedUser) return;

    navButtons.innerHTML = `
        <span class="user-greeting">
            Hello, ${savedUser.name}!
        </span>

        <button class="login-btn" id="logoutBtn">
            Logout
        </button>
    `;

    document.getElementById("logoutBtn")
        .addEventListener("click", logoutUser);

}

restoreLogin();
