const token = localStorage.getItem("jobTrackerToken");
if (!token) {
  window.location.href = "/login.html";
}
axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
let timeChartInstance = null;
let distChartInstance = null;

// Helper to format trends
const formatTrend = (elementId, value) => {
  const el = document.getElementById(elementId);
  if (value > 0) {
    el.textContent = `↑ ${value} vs last month`;
    el.className = 'trend up';
  } else if (value < 0) {
    el.textContent = `↓ ${Math.abs(value)} vs last month`;
    el.className = 'trend down';
  } else {
    el.textContent = `- vs last month`;
    el.className = 'trend';
  }
};

const populateMonthDropdown = () => {
  const select = document.getElementById('monthFilter');
  const today = new Date();
  // Generate last 6 months
  for (let i = 0; i < 6; i++) {
    const d = new Date(today.getFullYear(), today.getMonth() - i, 1);
    const value = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
    const label = d.toLocaleString('default', { month: 'long', year: 'numeric' });
    const option = document.createElement('option');
    option.value = value;
    option.textContent = label;
    select.appendChild(option);
  }
};

const loadAnalytics = async () => {
  const month = document.getElementById('monthFilter').value;
  
  try {
    const response = await axios.get(`/api/v1/applications/stats/analytics${month ? `?month=${month}` : ''}`);
    const { data } = response.data;

    // 1. Summary & Trends
    document.getElementById('s-total').textContent = data.summary.total;
    document.getElementById('s-active').textContent = data.summary.active;
    document.getElementById('s-interviews').textContent = data.summary.interviews;
    document.getElementById('s-offers').textContent = data.summary.offers;
    document.getElementById('s-rejected').textContent = data.summary.rejected;

    formatTrend('t-total', data.trends.total);
    formatTrend('t-active', data.trends.active);
    formatTrend('t-interviews', data.trends.interviews);
    formatTrend('t-offers', data.trends.offers);
    formatTrend('t-rejected', data.trends.rejected);

    // 2. Rates
    document.getElementById('r-response').textContent = `${data.rates.response}%`;
    document.getElementById('r-interview').textContent = `${data.rates.interview}%`;
    document.getElementById('r-offer').textContent = `${data.rates.offer}%`;
    document.getElementById('r-avgTime').textContent = data.rates.avgTime;

    // 3. Pipeline
    document.getElementById('p-applied').textContent = data.pipeline.applied;
    document.getElementById('p-screening').textContent = data.pipeline.screening;
    document.getElementById('p-assessment').textContent = data.pipeline.assessment;
    document.getElementById('p-interview').textContent = data.pipeline.interview;
    document.getElementById('p-final').textContent = data.pipeline.finalRound;
    document.getElementById('p-offer').textContent = data.pipeline.offer;

    // 4. Funnel Generator
    const funnelContainer = document.getElementById('funnelContainer');
    const maxVal = data.pipeline.applied || 1; // Prevent division by zero
    const funnelStages = [
      { label: 'Applied', val: data.pipeline.applied, color: '#673ab7' },
      { label: 'Screening', val: data.pipeline.screening, color: '#3f51b5' },
      { label: 'Assessment', val: data.pipeline.assessment, color: '#00bcd4' },
      { label: 'Interview', val: data.pipeline.interview, color: '#4caf50' },
      { label: 'Final Round', val: data.pipeline.finalRound, color: '#ff9800' },
      { label: 'Offers', val: data.pipeline.offer, color: '#ffc107' }
    ];
    
    funnelContainer.innerHTML = funnelStages.map(s => `
      <div class="funnel-row">
        <div class="funnel-label">${s.label}</div>
        <div class="funnel-bar-container">
          <div class="funnel-bar" style="width: ${(s.val / maxVal) * 100}%; background: ${s.color};"></div>
        </div>
        <div class="funnel-value">${s.val}</div>
      </div>
    `).join('');

    // 5. Top Companies Table
    const companyBody = document.getElementById('companyTableBody');
    companyBody.innerHTML = data.topCompanies.map(c => `
      <tr>
        <td><strong>${c.name}</strong></td>
        <td>${c.total}</td>
        <td>${c.interview}</td>
        <td>${c.offer}</td>
      </tr>
    `).join('');

    // 6. Attention Table
    const attentionBody = document.getElementById('attentionTableBody');
    if (data.attention.length === 0) {
      attentionBody.innerHTML = '<tr><td style="color: green;">All caught up!</td></tr>';
    } else {
      attentionBody.innerHTML = data.attention.map(a => `
        <tr>
          <td><strong>${a.company}</strong></td>
          <td style="text-align: right; color: #d32f2f; font-size: 0.8rem; font-weight: bold;">${a.type}</td>
        </tr>
      `).join('');
    }

    // 7. Render Charts
    if (timeChartInstance) timeChartInstance.destroy();
    if (distChartInstance) distChartInstance.destroy();

    const ctxTime = document.getElementById('timeChart').getContext('2d');
    timeChartInstance = new Chart(ctxTime, {
      type: 'line',
      data: {
        labels: data.timeSeries.labels,
        datasets: [{
          label: 'Applications',
          data: data.timeSeries.data,
          borderColor: '#4285f4',
          backgroundColor: 'rgba(66, 133, 244, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
    });

    const ctxDist = document.getElementById('distributionChart').getContext('2d');
    distChartInstance = new Chart(ctxDist, {
      type: 'doughnut',
      data: {
        labels: ['Applied', 'Screening', 'Assessment', 'Interview', 'Offer', 'Rejected'],
        datasets: [{
          data: data.distribution,
          backgroundColor: ['#673ab7', '#3f51b5', '#00bcd4', '#4caf50', '#ffc107', '#f44336']
        }]
      },
      options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'right', labels: { boxWidth: 12 } } } }
    });

  } catch (error) {
    console.error('Failed to load analytics', error);
  }
};

// Initialization
document.addEventListener('DOMContentLoaded', () => {
  populateMonthDropdown();
  loadAnalytics();

  // Listen for Month Filter changes
  document.getElementById('monthFilter').addEventListener('change', loadAnalytics);
});