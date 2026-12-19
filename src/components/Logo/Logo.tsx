import './Logo.css';

export interface LogoProps {
  mark?: boolean;
  small?: boolean;
}

export function Logo({
  mark = false,
  small = false,
}: LogoProps): React.ReactElement {
  const classes = ['logo', small ? 'logo--sm' : null]
    .filter((value): value is string => Boolean(value))
    .join(' ');

  return (
    <span className={classes}>
      <i aria-hidden="true">
        <b />
        <b />
        <b />
      </i>
      {mark ? null : 'Set Aside'}
    </span>
  );
}
