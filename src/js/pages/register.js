import { signUp } from '../auth.js';

export function getRegisterPage() {
  return `
    <section class="auth-page">
      <div class="auth-card">
        <div class="auth-brand">
          <h1>StudyBridge</h1>
          <p>Your learning journey starts here.</p>
        </div>

        <div class="auth-heading">
          <h2>Create an account</h2>
          <p>Start learning with StudyBridge.</p>
        </div>

        <form id="register-form">
          <div class="form-group">
            <label for="register-name">Full name</label>
            <input type="text" id="register-name" autocomplete="name" required />
          </div>

          <div class="form-group">
            <label for="register-email">Email address</label>
            <input type="email" id="register-email" autocomplete="email" required />
          </div>

          <div class="form-group">
            <label for="register-password">Password (at least 8 characters)</label>
            <input type="password" id="register-password" autocomplete="new-password" minlength="8" required />
          </div>

          <div class="form-group">
            <label for="confirm-password">Confirm password</label>
            <input type="password" id="confirm-password" autocomplete="new-password" required />
          </div>

          <p id="register-message" class="form-message" role="status"></p>

          <button type="submit" id="register-submit" class="auth-submit">
            Create account
          </button>
        </form>

        <p class="auth-switch">
          Already have an account?
          <a href="#login" id="go-to-login">Sign in</a>
        </p>
      </div>
    </section>
  `;
}

export function initializeRegisterPage() {
  const form = document.querySelector('#register-form');
  const message = document.querySelector('#register-message');
  const submitButton = document.querySelector('#register-submit');

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Get the values entered in the form
    const fullName = document.querySelector('#register-name').value.trim();
    const email = document.querySelector('#register-email').value.trim();
    const password = document.querySelector('#register-password').value;
    const confirmPassword = document.querySelector('#confirm-password').value;

    message.textContent = '';
    message.classList.remove('success');

    if (!fullName) {
      message.textContent = 'Full name is required.';
      return;
    }

    if (password !== confirmPassword) {
      message.textContent = 'Passwords do not match.';
      return;
    }

    submitButton.disabled = true;

    try {
      // Create the account using the existing authentication function
      const data = await signUp(email, password, fullName);

      // If email confirmation is needed, there is no session yet.
      if (!data.session) {
        message.classList.add('success');
        message.textContent = 'Check your email to confirm your account, then sign in.';
        form.reset();
      }
      // If there is a session, main.js displays the dashboard.
    } catch (error) {
      message.textContent = error.message;
    } finally {
      submitButton.disabled = false;
    }
  });
}
