interface SegmentedControlOptionBase {
  value: string;
  label: string;
  disabled?: boolean;
}

interface LabeledOption extends SegmentedControlOptionBase {
  icon?: string;
  labelHidden?: false;
}

interface IconOnlyOption extends SegmentedControlOptionBase {
  icon: string;
  labelHidden: true;
}

export type SegmentedControlOption = LabeledOption | IconOnlyOption;
