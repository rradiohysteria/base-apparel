document.getElementById('email-form').addEventListener('submit', (e) => {
    e.preventDefault();

    const emailInput = document.getElementById('email-input');
    const emailButton = document.getElementById('email-btn');
    const errorMessage = document.getElementById('error-message');
    const errorIcon = document.getElementById('error-icon');

    const email = emailInput.value;

    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    if (!emailRegex.test(email)) {
        emailInput.classList.add('error');
        emailButton.classList.add('btn--error');
        errorMessage.classList.remove('hidden');
        errorIcon.classList.remove('hidden');
    } else {
        emailInput.classList.remove('error');
        emailButton.classList.remove('btn--error');
        errorMessage.classList.add('hidden');
        errorIcon.classList.add('hidden');
    }
})