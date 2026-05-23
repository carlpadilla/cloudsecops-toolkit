import { describe, expect, it } from 'vitest';
import { azureChecklist } from './azureChecklist';
import { calculateAssessment, createMarkdownReport, getTopFindings } from './scoring';

describe('Azure checklist content', () => {
  it('ships with enough MVP controls across the core Azure hardening categories', () => {
    const categories = new Set(azureChecklist.map((item) => item.category));

    expect(azureChecklist.length).toBeGreaterThanOrEqual(35);
    expect(categories).toEqual(
      new Set([
        'Identity',
        'Privileged Access',
        'Network Security',
        'Storage Security',
        'Logging and Monitoring',
        'Backup and Recovery',
      ]),
    );
  });
});

describe('calculateAssessment', () => {
  it('calculates weighted score, risk level, and category progress', () => {
    const selected = new Set([
      'identity-mfa-all-users',
      'network-rdp-not-public',
      'storage-secure-transfer-required',
    ]);

    const result = calculateAssessment(azureChecklist, selected);

    expect(result.totalWeight).toBeGreaterThan(0);
    expect(result.completedWeight).toBe(30);
    expect(result.score).toBe(Math.round((30 / result.totalWeight) * 100));
    expect(result.riskLevel).toBe('Critical risk');
    expect(result.categoryScores.Identity.completed).toBeGreaterThan(0);
  });
});

describe('getTopFindings', () => {
  it('returns missing controls ordered by severity and weight', () => {
    const findings = getTopFindings(azureChecklist, new Set(['identity-mfa-all-users']), 3);

    expect(findings).toHaveLength(3);
    expect(findings[0].completed).toBe(false);
    expect(findings[0].severity).toBe('critical');
    expect(findings[0].id).not.toBe('identity-mfa-all-users');
  });
});

describe('createMarkdownReport', () => {
  it('creates an exportable report with score, findings, and remediation steps', () => {
    const assessment = calculateAssessment(azureChecklist, new Set(['identity-mfa-all-users']));
    const report = createMarkdownReport(assessment, getTopFindings(azureChecklist, assessment.selectedIds, 5));

    expect(report).toContain('# Azure Security Assessment Report');
    expect(report).toContain('Overall Score:');
    expect(report).toContain('Top Findings');
    expect(report).toContain('Recommended 7-Day Action Plan');
  });
});
