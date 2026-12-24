import { supabase } from './js/supabase.js';
import { getSession, signOut } from './js/auth.js';
import './styles/main.css';
import { renderPage, renderLoginPage } from './js/router.js';
// Find the main application container in index.html
const app = document.querySelector('#app');

// Create the application layout after authentication
function showDashboard() {
  app.innerHTML = `
  <div class="app-layout">

    <!-- SIDEBAR -->
    <aside class="sidebar">

      <div class="sidebar-brand">
        <span class="brand-icon">S</span>
        <h2>StudyBridge</h2>
      </div>

      <nav class="sidebar-nav">

        <p class="nav-heading">MENU</p>

        <a href="#" class="nav-link active" data-page="dashboard">
          Dashboard
        </a>

        <a href="#" class="nav-link" data-page="catalog">
          Course Catalog
        </a>

        <a href="#" class="nav-link" data-page="learning">
          My Learning
        </a>

        <a href="#" class="nav-link" data-page="live">
          Live Revision
        </a>

        <a href="#" class="nav-link" data-page="quizzes">
          Quizzes
        </a>

        <p class="nav-heading">ACCOUNT</p>

        <a href="#" class="nav-link" data-page="profile">
          My Profile
        </a>

      </nav>

    </aside>

    <!-- MAIN CONTENT -->
    <main class="main-content">

      <!-- TOP NAVIGATION -->
      <header class="topbar">
        <div>
          <h2 id="page-title">Dashboard</h2>
          <p>Welcome back to StudyBridge!</p>
        </div>

        <div class="topbar-user">
          <span class="user-avatar">S</span>
          <span>Student</span>
          <button type="button" id="logout-button" class="password-toggle">Sign out</button>
        </div>
      </header>

      <!-- PAGE CONTENT -->
        <section class="page-content" id="page-content">
        <div class="welcome-section">
          <h1>Your learning journey starts here.</h1>
          <p>Discover courses, develop skills and track your progress.</p>
        </div>

        <div class="dashboard-placeholder">
          <h2>Welcome to StudyBridge</h2>
          <p>Your dashboard will display your learning statistics here.</p>
        </div>

      </section>

    </main>

  </div>
`;

  // Select all sidebar navigation links
  const navigationLinks = document.querySelectorAll('.nav-link');

  // Listen for clicks on each navigation link
  navigationLinks.forEach((link) => {
    link.addEventListener('click', (event) => {

      // Prevent the default link behaviour
      event.preventDefault();

      // Get the selected page name
      const pageName = link.dataset.page;

      // Display the selected page
      renderPage(pageName);

      // Update the active navigation link
      navigationLinks.forEach((item) => {
        item.classList.remove('active');
      });

      link.classList.add('active');
    });
  });

  document.querySelector('#logout-button').addEventListener('click', async () => {
    try {
      await signOut();
    } catch (error) {
      alert(error.message);
    }
  });

  renderPage('dashboard');
}

async function startApp() {
  const session = await getSession();
  if (session) {
    if (!document.querySelector('.app-layout')) {
      showDashboard();
    }
  } else {
    renderLoginPage();
  }
}
supabase.auth.onAuthStateChange((event, session) => {
  if (event === 'SIGNED_IN' && session && !document.querySelector('.app-layout')) {
    showDashboard();
  }
  if (event === 'SIGNED_OUT') renderLoginPage();
});

startApp().catch((error) => {
  console.error(error);
  renderLoginPage();
});