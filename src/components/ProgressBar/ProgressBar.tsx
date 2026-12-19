import './ProgressBar.css';

const MIN_VISIBLE_PERCENT = 2;

export interface ProgressBarProps {
  value: number;
  max: number;
  tone?: 'teal' | 'amber' | 'positive' | 'info' | 'danger';
  thin?: boolean;
  label?: string;
}

export function ProgressBar({
  value,
  max,
  tone = 'teal',
  thin = false,
  label,
}: ProgressBarProps): React.ReactElement {
  const percent = Math.max(
    0,
    Math.min(100, Math.round((value / (max || 1)) * 100)),
  );
  const width = percent > 0 ? Math.max(percent, MIN_VISIBLE_PERCENT) : 0;
  const classes = ['bar', `bar--${tone}`, thin ? 'bar--thin' : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  return (
    <div className={classes} role="img" aria-label={label ?? `${percent}%`}>
      <i style={{ width: `${width}%` }} />
    </div>
  );
}
