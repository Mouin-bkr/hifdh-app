export type DivisionType = 'juz' | 'hizb' | 'nisf' | 'rub';

export const DIVISION_COUNTS: Record<DivisionType, number> = {
  juz: 30,
  hizb: 60,
  nisf: 120,
  rub: 240,
};

export const DIVISION_LABELS: Record<DivisionType, string> = {
  juz: 'Juz',
  hizb: 'Hizb',
  nisf: 'Nisf',
  rub: "Rub'",
};

export function getDivisionLabel(type: DivisionType, number: number): string {
  return `${DIVISION_LABELS[type]} ${number}`;
}
