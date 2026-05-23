import './styles/global.css';
import { azureChecklist } from './lib/azureChecklist';
import { calculateAssessment, createMarkdownReport, getTopFindings } from './lib/scoring';

const panel = document.querySelector<HTMLElement>('#checklist-panel');
const scoreValue = document.querySelector<HTMLElement>('#score-value');
const riskLevel = document.querySelector<HTMLElement>('#risk-level');
const categoryScores = document.querySelector<HTMLElement>('#category-scores');
const topFindings = document.querySelector<HTMLOListElement>('#top-findings');
const reportBox = document.querySelector<HTMLTextAreaElement>('#markdown-report');
const copyButton = document.querySelector<HTMLButtonElement>('#copy-report');
const clearButton = document.querySelector<HTMLButtonElement>('#clear-checklist');

const categories = [...new Set(azureChecklist.map((item) => item.category))];

function renderChecklist() {
  if (!panel) return;
  panel.innerHTML = categories
    .map((category) => {
      const controls = azureChecklist
        .filter((item) => item.category === category)
        .map(
          (item) => `
            <label class="check-item severity-${item.severity}">
              <input type="checkbox" value="${item.id}" />
              <span>
                <strong>${item.title}</strong>
                <small>${item.severity.toUpperCase()} · ${item.weight} pts</small>
                <em>${item.description}</em>
              </span>
            </label>`,
        )
        .join('');

      return `<section class="category-block"><h2>${category}</h2><div class="checklist-items">${controls}</div></section>`;
    })
    .join('');
}

function getCheckboxes() {
  return [...document.querySelectorAll<HTMLInputElement>('input[type="checkbox"][value]')];
}

function selectedIds() {
  return new Set(getCheckboxes().filter((box) => box.checked).map((box) => box.value));
}

function riskClass(label: string) {
  if (label === 'Strong') return 'strong';
  if (label === 'Good') return 'good';
  if (label === 'Needs improvement') return 'needs-improvement';
  if (label === 'High risk') return 'high';
  return 'critical';
}

function renderResults() {
  const selected = selectedIds();
  const assessment = calculateAssessment(azureChecklist, selected);
  const findings = getTopFindings(azureChecklist, selected, 5);
  const report = createMarkdownReport(assessment, findings);

  if (scoreValue) scoreValue.textContent = String(assessment.score);
  if (riskLevel) {
    riskLevel.textContent = assessment.riskLevel;
    riskLevel.className = `risk ${riskClass(assessment.riskLevel)}`;
  }

  if (categoryScores) {
    categoryScores.innerHTML = Object.entries(assessment.categoryScores)
      .map(([category, values]) => `<div><span>${category}</span><strong>${values.score}%</strong></div>`)
      .join('');
  }

  if (topFindings) {
    topFindings.innerHTML = findings
      .map((item) => `<li><strong>${item.title}</strong><span>${item.severity.toUpperCase()} · ${item.weight} pts</span><p>${item.remediation}</p></li>`)
      .join('');
  }

  if (reportBox) reportBox.value = report;
}

renderChecklist();
renderResults();

panel?.addEventListener('change', (event) => {
  if (event.target instanceof HTMLInputElement) renderResults();
});

copyButton?.addEventListener('click', async () => {
  if (!reportBox) return;
  await navigator.clipboard.writeText(reportBox.value);
  copyButton.textContent = 'Copied. Very good.';
  setTimeout(() => {
    copyButton.textContent = 'Copy Markdown report';
  }, 1800);
});

clearButton?.addEventListener('click', () => {
  getCheckboxes().forEach((box) => {
    box.checked = false;
  });
  renderResults();
});
