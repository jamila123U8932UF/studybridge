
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

          <div class="auth-options">
            <label class="remember-option">
              <input type="checkbox" id="remember-me" />
              Remember me
            </label>

            <a href="#" id="forgot-password">Forgot password?</a>
          </div>

          <p id="login-message" class="form-message"></p>

          <button type="submit" id="login-submit" class="auth-submit">
            Sign in
          </button>

        </form>

        <p class="auth-switch">
          Don't have an account?
          <a href="#" id="go-to-register">Create an account</a>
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

  // Show or hide the password
  togglePassword.addEventListener('click', () => {

    const isHidden = passwordInput.type === 'password';

    passwordInput.type = isHidden ? 'text' : 'password';

    togglePassword.textContent = isHidden ? 'Hide' : 'Show';
  });

  // Validate and handle the login form
  loginForm.addEventListener('submit', (event) => {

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
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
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

    // Backend authentication will be connected later
    loginMessage.textContent =
      'Your details are valid. Account verification is not connected yet.';
  });
}
