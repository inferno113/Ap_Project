function validateForm(event) {
    event.preventDefault(); // Prevent form submission

    // Get values from inputs
    var username = document.getElementById('username').value;
    var password = document.getElementById('password').value;

    // Simple validation
    if (username === '' || password === '') {
        showError('Please fill in all fields');
    } else {
        // Here, you might do an AJAX request to a server for actual verification
        // For this example, we'll just check if username is 'admin' and password is 'password'
        if (username === 'Tanishk' && password === 'tanishq@123') {
            // Redirect to dashboard or do something else on successful login
            alert('Login successful! Redirecting...');
            window.location.href = 'index.html'; // Redirect to another page
        } else {
            showError('Invalid username or password');
        }
    }
}

function showError(message) {
    var errorElement = document.getElementById('error');
    errorElement.textContent = message;
}
