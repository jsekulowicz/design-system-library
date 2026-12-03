export interface StepListStep {
  label: string;
  description?: string;
  disabled?: boolean;
  reason?: string;
}

export type StepStatus = 'done' | 'current' | 'upcoming';

export type StepListLayout = 'list' | 'compact';
