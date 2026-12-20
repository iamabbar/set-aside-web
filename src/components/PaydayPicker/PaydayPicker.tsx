import { RadioButton, RadioField, RadioGroup } from 'react-aria-components';
import { Note } from '../Note/Note';
import './PaydayPicker.css';

const DAYS = Array.from({ length: 31 }, (_, index) => index + 1);
const LAST_DAY_NOTE_THRESHOLD = 29;

function ordinal(day: number): string {
  const remainder = day % 100;
  if (remainder >= 11 && remainder <= 13) {
    return `${day}th`;
  }

  const suffixes = ['th', 'st', 'nd', 'rd'];
  return `${day}${suffixes[day % 10] ?? 'th'}`;
}

export interface PaydayPickerProps {
  value?: number;
  onChange: (day: number) => void;
  label?: string;
}

export function PaydayPicker({
  value,
  onChange,
  label,
}: PaydayPickerProps): React.ReactElement {
  const accessibleLabel = label ?? 'Payday';

  return (
    <div className="payday-field">
      <span className="payday-field__label">{accessibleLabel}</span>
      <RadioGroup
        aria-label={accessibleLabel}
        className="payday-days"
        value={value != null ? String(value) : null}
        onChange={(next) => onChange(Number(next))}
      >
        {DAYS.map((day) => (
          <RadioField key={day} value={String(day)}>
            <RadioButton className="payday-day">{day}</RadioButton>
          </RadioField>
        ))}
      </RadioGroup>
      <span className="payday-hint" aria-live="polite">
        {value
          ? `Paid on the ${ordinal(value)} of every month`
          : 'Pick the day you usually get paid'}
      </span>
      {value != null && value >= LAST_DAY_NOTE_THRESHOLD ? (
        <Note tone="info">
          Some months don&apos;t have a {ordinal(value)} — then we use the last
          day of the month.
        </Note>
      ) : null}
    </div>
  );
}
