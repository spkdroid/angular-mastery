import type { CalculatorButton } from '../models/calculator-button';

export const CALCULATOR_BUTTONS = [
  { id: 'clear', label: 'AC', type: 'action', value: 'clear', ariaLabel: 'Clear' },
  { id: 'backspace', label: '⌫', type: 'action', value: 'backspace', ariaLabel: 'Backspace' },
  { id: 'modulo', label: '%', type: 'operator', value: '%', ariaLabel: 'Remainder' },
  { id: 'divide', label: '÷', type: 'operator', value: '/', ariaLabel: 'Divide' },
  { id: '7', label: '7', type: 'number', value: '7' },
  { id: '8', label: '8', type: 'number', value: '8' },
  { id: '9', label: '9', type: 'number', value: '9' },
  { id: 'multiply', label: '×', type: 'operator', value: '*', ariaLabel: 'Multiply' },
  { id: '4', label: '4', type: 'number', value: '4' },
  { id: '5', label: '5', type: 'number', value: '5' },
  { id: '6', label: '6', type: 'number', value: '6' },
  { id: 'subtract', label: '−', type: 'operator', value: '-', ariaLabel: 'Subtract' },
  { id: '1', label: '1', type: 'number', value: '1' },
  { id: '2', label: '2', type: 'number', value: '2' },
  { id: '3', label: '3', type: 'number', value: '3' },
  { id: 'add', label: '+', type: 'operator', value: '+', ariaLabel: 'Add' },
  { id: '0', label: '0', type: 'number', value: '0', span: 2 },
  { id: 'decimal', label: '.', type: 'decimal', value: '.' },
  { id: 'equals', label: '=', type: 'equals', value: '=', ariaLabel: 'Calculate result' },
] as const satisfies readonly CalculatorButton[];
