import './Logo.css';

export interface LogoProps {
  mark?: boolean;
  small?: boolean;
}

/**
 * `small` applies `sa-logo--sm` to match the design system's class name, but
 * docs/design/system/bundle.css never defines that class — there is no
 * small-size styling to match yet. Flagged as a design follow-up.
 */
export function Logo({
  mark = false,
  small = false,
}: LogoProps): React.ReactElement {
  const classes = ['sa-logo', small ? 'sa-logo--sm' : null]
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
