
import {
  renderDashboardCharts,
  destroyDashboardCharts
} from './charts/dashboard-charts.js';

import { getDashboardPage } from './pages/dashboard.js';
import {
  getLoginPage,
  initializeLoginPage
} from './pages/login.js';

import {
  getRegisterPage,
  initializeRegisterPage
} from './pages/register.js';

// Pages available inside the authenticated application
const pages = {
  dashboard: {
    title: 'Dashboard',
    content: getDashboardPage()
  },

  catalog: {
    title: 'Course Catalog',
    content: `
      <div class="welcome-section">
        <h1>Explore courses</h1>
        <p>Discover courses and find something new to learn.</p>
      </div>
    `
  },

  learning: {
    title: 'My Learning',
    content: `
      <div class="welcome-section">
        <h1>My Learning</h1>
        <p>Your enrolled courses will appear here.</p>
      </div>
    `
  },

  live: {
    title: 'Live Revision',
    content: `
      <div class="welcome-section">
        <h1>Live Revision Sessions</h1>
        <p>Discover upcoming revision sessions with instructors.</p>
      </div>
    `
  },

  quizzes: {
    title: 'Quizzes',
    content: `
      <div class="welcome-section">
        <h1>Test your knowledge</h1>
        <p>Your available quizzes will appear here.</p>
      </div>
    `
  },

  profile: {
    title: 'My Profile',
    content: `
      <div class="welcome-section">
        <h1>My Profile</h1>
        <p>Your account information will appear here.</p>
      </div>
    `
  }
};

// Display the public login page
export function renderLoginPage() {
  destroyDashboardCharts();

  const app = document.querySelector('#app');

  app.innerHTML = getLoginPage();

  initializeLoginPage();

  document.querySelector('#go-to-register').addEventListener('click', (event) => {
    event.preventDefault();
    renderRegisterPage();
  });
}

// Display the public registration page
export function renderRegisterPage() {
  destroyDashboardCharts();
  const app = document.querySelector('#app');
  app.innerHTML = getRegisterPage();
  initializeRegisterPage();

  document.querySelector('#go-to-login').addEventListener('click', (event) => {
    event.preventDefault();
    renderLoginPage();
  });
}

// Display the selected authenticated page
export function renderPage(pageName) {
  const page = pages[pageName];

  // Stop if the requested page does not exist
  if (!page) {
    console.error('Page not found:', pageName);
    return;
  }

  // Find the page title and content containers
  const pageTitle = document.querySelector('#page-title');
  const pageContent = document.querySelector('#page-content');

  // Make sure the application layout exists
  if (!pageTitle || !pageContent) {
    console.error('Application layout not found.');
    return;
  }

  // Remove charts from the previous page
  destroyDashboardCharts();

  // Update the page title and content
  pageTitle.textContent = page.title;
  pageContent.innerHTML = page.content;

  // Recreate charts only on the dashboard
  if (pageName === 'dashboard') {
    renderDashboardCharts();
  }
}
