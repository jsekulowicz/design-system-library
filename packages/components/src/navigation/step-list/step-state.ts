import type { StepListStep, StepStatus } from './types.js';

export function getStepStatus(index: number, currentIndex: number): StepStatus {
  if (index < currentIndex) {
    return 'done';
  }
  if (index === currentIndex) {
    return 'current';
  }
  return 'upcoming';
}

export function getAriaCurrent(step: StepListStep, status: StepStatus): 'step' | undefined {
  return status === 'current' && !step.disabled ? 'step' : undefined;
}

export function getAriaDisabled(step: StepListStep): 'true' | undefined {
  return step.disabled ? 'true' : undefined;
}

export function getStepAsRendered(step: StepListStep, index: number, currentIndex: number): StepListStep {
  if (index !== currentIndex || !step.disabled) {
    return step;
  }
  return { ...step, disabled: false, reason: undefined };
}

export function warnWhenTheCurrentStepTurnsDisabled(
  steps: StepListStep[],
  currentIndex: number,
  currentStepWasDisabled: boolean,
): boolean {
  const currentStepIsDisabled = Boolean(steps[currentIndex]?.disabled);
  if (currentStepIsDisabled && !currentStepWasDisabled) {
    console.warn(
      `<ds-step-list>: the step at current-index ${currentIndex} is disabled. Disabled only stops the reader moving to a step, so it is shown as the current step.`,
    );
  }
  return currentStepIsDisabled;
}
