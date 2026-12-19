import './Avatar.css';

export interface AvatarProps {
  name: string;
  tone?: 'positive' | 'danger';
  label?: string;
}

export function Avatar({ name, tone, label }: AvatarProps): React.ReactElement {
  const initial = (name || '?').trim().charAt(0).toUpperCase();
  const classes = ['avatar', tone ? `avatar--${tone}` : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  return (
    <span className={classes} aria-label={label}>
      {initial}
    </span>
  );
}
