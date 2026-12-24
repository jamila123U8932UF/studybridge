import { signIn } from '../auth.js';

export function getLoginPage() {
  return `
    <section class="auth-page">
      <div class="auth-card">

        <div class="auth-brand">
          <h1>StudyBridge</h1>
          <p>Your learning journey starts here.</p>
        </div>

        <div class="auth-heading">
          <h2>Welcome back</h2>
          <p>Sign in to continue learning.</p>
        </div>

        <form id="login-form" novalidate>

          <div class="form-group">
            <label for="login-email">Email address</label>
            <input
              type="email"
              id="login-email"
              name="email"
              placeholder="you@example.com"
              autocomplete="email"
              required
            />
            <small class="field-error" id="email-error"></small>
          </div>

          <div class="form-group">
            <label for="login-password">Password</label>

            <div class="password-wrapper">
              <input
                type="password"
                id="login-password"
                name="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
              />

              <button type="button" id="toggle-password"
                class="password-toggle">
                Show
              </button>
            </div>

            <small class="field-error" id="password-error"></small>
          </div>

          <p id="login-message" class="form-message" role="status"></p>

          <button type="submit" id="login-submit" class="auth-submit">
            Sign in
          </button>

        </form>

        <p class="auth-switch">
          Don't have an account?
          <a href="#register" id="go-to-register">Create an account</a>
        </p>

      </div>
    </section>
  `;
}

// Attach login page interactions
export function initializeLoginPage() {

  const loginForm = document.querySelector('#login-form');
  const emailInput = document.querySelector('#login-email');
  const passwordInput = document.querySelector('#login-password');

  const emailError = document.querySelector('#email-error');
  const passwordError = document.querySelector('#password-error');
  const loginMessage = document.querySelector('#login-message');

  const togglePassword = document.querySelector('#toggle-password');
  const submitButton = document.querySelector('#login-submit');

  // Show or hide the password
  togglePassword.addEventListener('click', () => {

    const isHidden = passwordInput.type === 'password';

    passwordInput.type = isHidden ? 'text' : 'password';

    togglePassword.textContent = isHidden ? 'Hide' : 'Show';
  });

  // Validate and handle the login form
  loginForm.addEventListener('submit', async (event) => {

    event.preventDefault();

    // Reset previous errors
    emailError.textContent = '';
    passwordError.textContent = '';
    loginMessage.textContent = '';

    const email = emailInput.value.trim();
    const password = passwordInput.value;

    let isValid = true;

    // Validate email
    if (!email) {
      emailError.textContent = 'Email is required.';
      isValid = false;
    } else if (emailInput.validity.typeMismatch) {
      emailError.textContent = 'Please enter a valid email address.';
      isValid = false;
    }

    // Validate password
    if (!password) {
      passwordError.textContent = 'Password is required.';
      isValid = false;
    }

    // Stop if validation fails
    if (!isValid) {
      return;
    }

    // Ask Supabase to verify the account
    submitButton.disabled = true;

    try {
      await signIn(email, password);
      // main.js displays the dashboard when Supabase reports SIGNED_IN.
    } catch (error) {
      loginMessage.textContent = error.message;
    } finally {
      submitButton.disabled = false;
    }
  });
}
