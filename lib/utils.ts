export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[];

function flattenClasses(input: ClassValue, acc: string[]): void {
  if (!input && input !== 0) return;
  if (typeof input === 'string' || typeof input === 'number') {
    const trimmed = String(input).trim();
    if (trimmed) acc.push(trimmed);
    return;
  }
  if (Array.isArray(input)) {
    for (const item of input) {
      flattenClasses(item, acc);
    }
  }
}

export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  for (const input of inputs) {
    flattenClasses(input, classes);
  }
  return classes.join(' ');
}
