export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'informational';

export type ChecklistCategory =
  | 'Identity'
  | 'Privileged Access'
  | 'Network Security'
  | 'Storage Security'
  | 'Logging and Monitoring'
  | 'Backup and Recovery';

export type ChecklistItem = {
  id: string;
  category: ChecklistCategory;
  title: string;
  severity: Severity;
  weight: number;
  description: string;
  risk: string;
  remediation: string;
  validation: string;
  portalPath?: string;
  cli?: string;
  completed?: boolean;
};

export type CategoryScore = {
  completed: number;
  total: number;
  score: number;
};

export type AssessmentResult = {
  selectedIds: Set<string>;
  score: number;
  riskLevel: string;
  completedWeight: number;
  totalWeight: number;
  categoryScores: Record<ChecklistCategory, CategoryScore>;
};
