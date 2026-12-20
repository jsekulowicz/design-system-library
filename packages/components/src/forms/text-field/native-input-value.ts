let scratchInput: HTMLInputElement | null = null;

export function toNativeInputValue(type: string, value: string): string {
  scratchInput ??= document.createElement('input');
  scratchInput.type = type;
  scratchInput.value = value;
  return scratchInput.value;
}
