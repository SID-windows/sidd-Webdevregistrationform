// Get form and input elements
const registrationForm = document.getElementById('registrationForm');
const fullNameInput = document.getElementById('fullName');
const emailInput = document.getElementById('email');
const phoneNumberInput = document.getElementById('phoneNumber');
const passwordInput = document.getElementById('password');
const confirmPasswordInput = document.getElementById('confirmPassword');

// Get feedback elements for displaying validation messages
const fullNameFeedback = document.getElementById('fullNameFeedback');
const emailFeedback = document.getElementById('emailFeedback');
const phoneNumberFeedback = document.getElementById('phoneNumberFeedback');
const passwordFeedback = document.getElementById('passwordFeedback');
const confirmPasswordFeedback = document.getElementById('confirmPasswordFeedback');

/**
 * Function to set validation state for an input field.
 * This adds/removes Bootstrap's `is-valid` and `is-invalid` classes
 * and updates the feedback message.
 * @param {HTMLElement} inputElement - The input field element.
 * @param {HTMLElement} feedbackElement - The feedback message element.
 * @param {boolean} isValid - True if the input is valid, false otherwise.
 * @param {string} message - The validation message to display if invalid.
 */
function setValidationState(inputElement, feedbackElement, isValid, message) {
    if (isValid) {
        inputElement.classList.remove('is-invalid');
        inputElement.classList.add('is-valid');
        feedbackElement.textContent = ''; // Clear message for valid state
    } else {
        inputElement.classList.remove('is-valid');
        inputElement.classList.add('is-invalid');
        feedbackElement.textContent = message; // Set error message for invalid state
    }
}

/**
 * Validates the Full Name field.
 * Criteria: Must not be less than 5 characters.
 * @returns {boolean} True if name is valid, false otherwise.
 */
function validateFullName() {
    const fullName = fullNameInput.value.trim(); // .trim() removes whitespace from both ends
    if (fullName.length < 5) {
        setValidationState(fullNameInput, fullNameFeedback, false, 'Full Name must be at least 5 characters long.');
        return false;
    }
    setValidationState(fullNameInput, fullNameFeedback, true, '');
    return true;
}

/**
 * Validates the Email ID field.
 * Criteria: Should have an '@' character and follow a basic email format.
 * @returns {boolean} True if email is valid, false otherwise.
 */
function validateEmail() {
    const email = emailInput.value.trim();
    // A simple regex to check for email format: something@something.something
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        setValidationState(emailInput, emailFeedback, false, 'Please enter a correct email ID (e.g., user@example.com).');
        return false;
    }
    setValidationState(emailInput, emailFeedback, true, '');
    return true;
}

/**
 * Validates the Phone Number field.
 * Criteria: Must be a 10-digit number and cannot be '1234567890'.
 * @returns {boolean} True if phone number is valid, false otherwise.
 */
function validatePhoneNumber() {
    const phoneNumber = phoneNumberInput.value.trim();
    // Regex to check for exactly 10 digits
    // Explicitly check for '1234567890' (corrected from previous example's '123456789')
    if (!/^\d{10}$/.test(phoneNumber) || phoneNumber === '1234567890') {
        setValidationState(phoneNumberInput, phoneNumberFeedback, false, 'Phone Number must be a 10-digit number and not "1234567890".');
        return false;
    }
    setValidationState(phoneNumberInput, phoneNumberFeedback, true, '');
    return true;
}

/**
 * Validates the Password field.
 * Criteria:
 * - Cannot be 'password'.
 * - Cannot be 'name of the user' (case-insensitive, spaces removed from name).
 * - Must be at least 8 characters.
 * @returns {boolean} True if password is valid, false otherwise.
 */
function validatePassword() {
    const password = passwordInput.value;
    const fullName = fullNameInput.value.trim().toLowerCase(); // Get full name for comparison

    let isValid = true;
    let errorMessage = '';

    if (password.length < 8) {
        isValid = false;
        errorMessage = 'Password must be at least 8 characters long.';
    } else if (password.toLowerCase() === 'password') {
        isValid = false;
        errorMessage = 'Password cannot be "password".';
    } else if (fullName && password.toLowerCase().includes(fullName.replace(/\s/g, '').toLowerCase())) {
        // Check if password contains user's name (case-insensitive, spaces removed from name)
        isValid = false;
        errorMessage = 'Password cannot contain your full name.';
    }

    setValidationState(passwordInput, passwordFeedback, isValid, errorMessage);
    return isValid;
}

/**
 * Validates the Confirm Password field.
 * Criteria: Must match the Password field.
 * @returns {boolean} True if passwords match, false otherwise.
 */
function validateConfirmPassword() {
    const password = passwordInput.value;
    const confirmPassword = confirmPasswordInput.value;

    if (password !== confirmPassword) {
        setValidationState(confirmPasswordInput, confirmPasswordFeedback, false, 'Passwords do not match.');
        return false;
    }
    setValidationState(confirmPasswordInput, confirmPasswordFeedback, true, '');
    return true;
}

/**
 * Orchestrates all individual validation functions.
 * This function is called on form submission.
 * It ensures all fields are validated and provides immediate feedback.
 * @returns {boolean} True if all fields are valid, false otherwise.
 */
function validateForm() {
    // Run all validations and store their results.
    // Order matters for password validation (password must be validated before confirmPassword).
    const isFullNameValid = validateFullName();
    const isEmailValid = validateEmail();
    const isPhoneNumberValid = validatePhoneNumber();
    const isPasswordValid = validatePassword();
    // confirmPassword must be validated AFTER password, as it depends on password's value.
    const isConfirmPasswordValid = validateConfirmPassword();

    // Return true only if ALL validations pass.
    return isFullNameValid && isEmailValid && isPhoneNumberValid && isPasswordValid && isConfirmPasswordValid;
}

// --- Event Listeners ---

// Add 'change' event listeners for real-time validation as the user types/moves between fields.
// This provides immediate feedback without waiting for form submission.
fullNameInput.addEventListener('change', validateFullName);
emailInput.addEventListener('change', validateEmail);
phoneNumberInput.addEventListener('change', validatePhoneNumber);
passwordInput.addEventListener('change', validatePassword);
// Confirm password should also react to its own changes
confirmPasswordInput.addEventListener('change', validateConfirmPassword);
// And also react if the main password field changes, to ensure consistency
passwordInput.addEventListener('change', validateConfirmPassword);


// Add 'submit' event listener to the form to handle overall validation on submission.
registrationForm.addEventListener('submit', function(event) {
    // Prevent the default form submission behavior (page reload).
    event.preventDefault();

    // Perform all validations.
    const isValid = validateForm();

    if (isValid) {
        // If all validations pass, you can proceed with actual form submission logic.
        // For a real application, you'd typically send data to a server using fetch() or XMLHttpRequest.
        alert('Form submitted successfully!'); // Placeholder for successful submission
        registrationForm.reset(); // Clear the form fields
        // Optionally, remove the 'is-valid' classes to clear green borders after reset.
        [fullNameInput, emailInput, phoneNumberInput, passwordInput, confirmPasswordInput].forEach(input => {
            input.classList.remove('is-valid', 'is-invalid');
        });
    } else {
        // If validation fails, rely on the individual field feedback messages.
        // An alert can also be shown, but the specific feedback is more user-friendly.
        alert('Please correct the errors in the form before submitting.');
    }
});