import { getToken, logout, getUsername, setToken } from '../services/auth.service.js';
import { View } from './View.js';
import { loginUser } from '../api/api.js';
import { Toast } from '../components/Toast.js';

export class LoginView extends View {
  isDirty = false;


  handleBeforeUnload = (event) => {
    if (!this.isDirty) return;
    event.preventDefault();
    event.returnValue = '';
  }

  async render() {
    this.isDirty = false;
    window.addEventListener('beforeunload', this.handleBeforeUnload);

    if (getToken()) {
      const box = document.createElement('div');
      box.className = 'login-box';
      box.innerHTML = `
      <h1>Account</h1>
        <p class="muted">Logged in as <strong>${getUsername()}</strong></p>
        <button class="btn btn--ghost" type="button" data-action="logout">Log out</button>
      `;

      box.querySelector('[data-action="logout"]').addEventListener('click', () => {
        logout();
        location.hash = '#/';
      });

      this.root.replaceChildren(box);
      return;
    }

    const form = document.createElement('form');
    form.className = 'login-box';
    form.innerHTML = `
    <h1>Login</h1>

      <div class="form-group">
        <label for="username">Username</label>
        <input class="field" id="username" name="username" type="text" required />
      </div>

      <div class="form-group">
        <label for="password">Password</label>
        <input class="field" id="password" name="password" type="password" required />
        <p class="error-text" hidden>Password must be at least 4 characters</p>
      </div>

      <p class="error-text" data-role="form-error" hidden></p>
      <button class="btn" type="submit">Log in</button>
    `

    const usernameInput = form.querySelector('#username');
    const passwordInput = form.querySelector('#password');
    const pwError = passwordInput.nextElementSibling;
    const formError = form.querySelector('[data-role="form-error"]');
    const submitBtn = form.querySelector('button[type="submit"]');

    const markDirty = () => {
      this.isDirty = true;
    };

    usernameInput.addEventListener('input', markDirty);
    passwordInput.addEventListener('input', markDirty);

    passwordInput.addEventListener('focus', () => {
      pwError.hidden = true;
    })

    passwordInput.addEventListener('blur', () => {
      if (passwordInput.value.length > 0 && passwordInput.value.length < 4) {
        pwError.hidden = false;
      }
    })

    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      formError.hidden = true;

      const username = usernameInput.value.trim();
      const password = passwordInput.value;

      if (password.length < 4) {
        pwError.hidden = false;
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'Logging in...';

      try {
        const data = await loginUser({ username, password });
        setToken(data.token, username);
        this.isDirty = false;
        location.hash = '#/';
        new Toast('Welcome Back! <3 ').show();
      } catch (error) {
        formError.textContent = `Login failed: ${error.message}`;
        formError.hidden = false;
        submitBtn.disabled = false;
        submitBtn.textContent = 'Log in';
      }
    })

    this.root.replaceChildren(form);
  }

  destroy() {
    window.removeEventListener('beforeunload', this.handleBeforeUnload);
  }
}
