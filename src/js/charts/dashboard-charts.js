// Import Chart.js
import Chart from 'chart.js/auto';

// Store all created charts
let chartInstances = [];

// Destroy old charts before creating new ones
export function destroyDashboardCharts() {
  chartInstances.forEach((chart) => {
    chart.destroy();
  });

  chartInstances = [];
}

// Create all five dashboard charts
export function renderDashboardCharts() {

  // Make sure previous charts are removed
  destroyDashboardCharts();

  // 1. PIE CHART: Course categories
  const categoriesChart = new Chart(
    document.querySelector('#course-categories-chart'),
    {
      type: 'pie',

      data: {
        labels: ['Programming', 'Business', 'Design', 'Science'],

        datasets: [{
          label: 'Courses',
          data: [4, 3, 2, 3]
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    }
  );

  // 2. DOUGHNUT CHART: Lesson completion
  const completionChart = new Chart(
    document.querySelector('#lesson-completion-chart'),
    {
      type: 'doughnut',

      data: {
        labels: ['Completed', 'Remaining'],

        datasets: [{
          label: 'Lessons',
          data: [36, 14]
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    }
  );

  // 3. BAR CHART: Quiz performance
  const quizChart = new Chart(
    document.querySelector('#quiz-performance-chart'),
    {
      type: 'bar',

      data: {
        labels: ['Quiz 1', 'Quiz 2', 'Quiz 3', 'Quiz 4'],

        datasets: [{
          label: 'Score (%)',
          data: [75, 88, 65, 92]
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            beginAtZero: true,
            max: 100
          }
        }
      }
    }
  );

  // 4. LINE CHART: Weekly learning activity
  const activityChart = new Chart(
    document.querySelector('#weekly-activity-chart'),
    {
      type: 'line',

      data: {
        labels: [
          'Monday',
          'Tuesday',
          'Wednesday',
          'Thursday',
          'Friday',
          'Saturday',
          'Sunday'
        ],

        datasets: [{
          label: 'Learning hours',
          data: [1, 2, 1.5, 3, 2, 4, 1],
          tension: 0.3
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          y: {
            beginAtZero: true
          }
        }
      }
    }
  );

  // 5. RADAR CHART: Skills performance
  const skillsChart = new Chart(
    document.querySelector('#skills-performance-chart'),
    {
      type: 'radar',

      data: {
        labels: [
          'Programming',
          'Problem Solving',
          'Communication',
          'Research',
          'Critical Thinking'
        ],

        datasets: [{
          label: 'Skills score (%)',
          data: [80, 70, 85, 65, 90]
        }]
      },

      options: {
        responsive: true,
        maintainAspectRatio: false,

        scales: {
          r: {
            min: 0,
            max: 100
          }
        }
      }
    }
  );

  // Keep references to all five charts
  chartInstances = [
    categoriesChart,
    completionChart,
    quizChart,
    activityChart,
    skillsChart
  ];
}