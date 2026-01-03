document.addEventListener('DOMContentLoaded', () => {
    const roleBtns = document.querySelectorAll('.role-btn');
    const formTitle = document.getElementById('form-title');
    const selectedRoleInput = document.getElementById('selected-role');
    const loginForm = document.getElementById('login-form');
    const registerBtn = document.getElementById('register-btn');

    // Role switching logic
    roleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            roleBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');

            // Update form context
            const role = btn.dataset.role;
            const roleName = btn.innerText;

            formTitle.textContent = `${roleName} Login`;
            selectedRoleInput.value = role;

            // Show/Hide Register button
            if (role === 'admin') {
                registerBtn.classList.remove('hidden');
            } else {
                registerBtn.classList.add('hidden');
            }

            // Optional: Add visual feedback - e.g., change button color based on role
            // This can be expanded if different roles need distinctive colors
        });
    });

    // Form submission handling
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const role = selectedRoleInput.value;
        const username = document.getElementById('username').value;

        // Simulating login process
        const btn = document.querySelector('.login-btn');
        const originalText = btn.innerText;

        btn.innerText = 'Logging in...';
        btn.disabled = true;
        btn.style.opacity = '0.7';

        setTimeout(() => {
            alert(`Logged in as ${role.toUpperCase()}\nUsername: ${username}`);
            // Reset button
            btn.innerText = originalText;
            btn.disabled = false;
            btn.style.opacity = '1';

            // Here you would redirect or submit to actual backend
        }, 1500);
    });

    // Add input animations
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            input.parentElement.parentElement.classList.remove('focused');
        });
    });
});
