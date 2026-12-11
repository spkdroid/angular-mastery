export type Digit = '0'|'1'|'2'|'3'|'4'|'5'|'6'|'7'|'8'|'9';
export type Operator = '+'|'-'|'*'|'/'|'%';
export type ButtonType = 'number'|'operator'|'action'|'equals'|'decimal';
export interface CalculatorButton {
  readonly id: string;
  readonly label: string;
  readonly type: ButtonType;
  readonly value: string;
  readonly ariaLabel?: string;
  readonly span?: number;
}
