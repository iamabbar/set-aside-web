import type { ReactNode } from 'react';
import './Chip.css';

type ChipStatus =
  | 'covered'
  | 'ontrack'
  | 'short'
  | 'paid'
  | 'late'
  | 'pending'
  | 'expense'
  | 'income'
  | 'bill'
  | 'debt';
type ChipTone = 'positive' | 'amber' | 'info' | 'danger' | 'neutral';

const STATUS_PRESETS: Record<ChipStatus, { tone: ChipTone; label: string }> = {
  covered: { tone: 'positive', label: 'Covered' },
  ontrack: { tone: 'info', label: 'On track' },
  short: { tone: 'amber', label: 'Short' },
  paid: { tone: 'positive', label: 'Paid' },
  late: { tone: 'danger', label: 'Late' },
  pending: { tone: 'neutral', label: 'Pending' },
  expense: { tone: 'neutral', label: 'Expense' },
  income: { tone: 'positive', label: 'Income' },
  bill: { tone: 'info', label: 'Bill' },
  debt: { tone: 'danger', label: 'Debt' },
};

export interface ChipProps {
  status?: ChipStatus;
  tone?: ChipTone;
  children?: ReactNode;
}

export function Chip({
  status,
  tone,
  children,
}: ChipProps): React.ReactElement {
  const preset = status
    ? STATUS_PRESETS[status]
    : { tone: tone ?? 'neutral', label: '' };

  return (
    <span className={`chip chip--${preset.tone}`}>
      {children ?? preset.label}
    </span>
  );
}
