/* ==========================================
   LOGIN FUNCTIONS
   ========================================== */

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('passwordInput');
    const eyeIcon = document.getElementById('eyeIcon');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        eyeIcon.classList.remove('fa-eye');
        eyeIcon.classList.add('fa-eye-slash');
    } else {
        passwordInput.type = 'password';
        eyeIcon.classList.remove('fa-eye-slash');
        eyeIcon.classList.add('fa-eye');
    }
}

// Handle login submit
function handleLogin(event) {
    event.preventDefault();
    
    const form = document.getElementById('loginForm');
    const username = form.username.value;
    const password = form.password.value;
    const userType = form.user_type.value;
    
    // Validate
    if (!username || !password || !userType) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Redirect based on user type
    if (userType === 'customer') {
        window.location.href = 'dashboard.html';
    } else if (userType === 'technician') {
        window.location.href = 'technician.html';
    } else if (userType === 'admin') {
        window.location.href = 'admin.html';
    } else {
        alert('Login successful!\n\nWelcome, ' + username + '!');
    }
}