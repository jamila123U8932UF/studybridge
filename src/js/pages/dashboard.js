// Create the dashboard page
export function getDashboardPage() {

  // Information displayed in the six KPI cards
  const metrics = [
    {
      id: 'enrolled-courses',
      title: 'Enrolled Courses',
      value: '0',
      description: 'Courses you have joined'
    },
    {
      id: 'completed-courses',
      title: 'Completed Courses',
      value: '0',
      description: 'Courses you have finished'
    },
    {
      id: 'learning-hours',
      title: 'Learning Hours',
      value: '0',
      description: 'Total hours spent learning'
    },
    {
      id: 'average-score',
      title: 'Average Quiz Score',
      value: '—',
      description: 'Your average assessment result'
    },
    {
      id: 'upcoming-sessions',
      title: 'Upcoming Sessions',
      value: '0',
      description: 'Sessions you have registered for'
    },
    {
      id: 'completed-lessons',
      title: 'Completed Lessons',
      value: '0',
      description: 'Lessons marked as completed'
    }
  ];

  // Generate the HTML for every KPI card
  const metricCards = metrics.map((metric) => {
    return `
      <article class="kpi-card">
        <p class="kpi-title">${metric.title}</p>
        <h2 id="metric-${metric.id}" class="kpi-value">
          ${metric.value}
        </h2>
        <p class="kpi-description">${metric.description}</p>
      </article>
    `;
  }).join('');

  // Return the complete dashboard HTML
  return `
    <div class="dashboard-page">

      <section class="welcome-section">
        <h1>Welcome to StudyBridge</h1>
        <p>Here is an overview of your learning activity.</p>
      </section>

      <section class="kpi-grid">
        ${metricCards}
      </section>

      <section class="dashboard-section">
        <div class="section-heading">
          <h2>Learning Analytics</h2>
          <p>Visual insights into your learning activity.</p>
        </div>

        <div class="charts-grid">

          <article class="chart-card">
            <h3>Course Progress</h3>
            <div class="chart-placeholder">
              Chart coming next
            </div>
          </article>

          <article class="chart-card">
            <h3>Course Categories</h3>
            <div class="chart-placeholder">
              Chart coming next
            </div>
          </article>

          <article class="chart-card">
            <h3>Weekly Learning Activity</h3>
            <div class="chart-placeholder">
              Chart coming next
            </div>
          </article>

          <article class="chart-card">
            <h3>Quiz Performance</h3>
            <div class="chart-placeholder">
              Chart coming next
            </div>
          </article>

          <article class="chart-card">
  <h3>Course Categories</h3>
  <div class="chart-container">
    <canvas id="course-categories-chart"></canvas>
  </div>
  <p class="chart-note">Demonstration data — not live records.</p>
</article>

<article class="chart-card">
  <h3>Lesson Completion</h3>
  <div class="chart-container">
    <canvas id="lesson-completion-chart"></canvas>
  </div>
  <p class="chart-note">Demonstration data — not live records.</p>
</article>

<article class="chart-card">
  <h3>Quiz Performance</h3>
  <div class="chart-container">
    <canvas id="quiz-performance-chart"></canvas>
  </div>
  <p class="chart-note">Demonstration data — not live records.</p>
</article>

<article class="chart-card">
  <h3>Weekly Learning Activity</h3>
  <div class="chart-container">
    <canvas id="weekly-activity-chart"></canvas>
  </div>
  <p class="chart-note">Demonstration data — not live records.</p>
</article>

<article class="chart-card">
  <h3>Skills Performance</h3>
  <div class="chart-container">
    <canvas id="skills-performance-chart"></canvas>
  </div>
  <p class="chart-note">Demonstration data — not live records.</p>
</article>

        </div>
      </section>

    </div>
  `;
}