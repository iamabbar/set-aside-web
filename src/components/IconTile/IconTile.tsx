import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './IconTile.css';

export interface IconTileProps {
  icon?: IconName;
  tone?: 'teal' | 'amber' | 'positive' | 'danger';
  children?: ReactNode;
}

export function IconTile({
  icon,
  tone,
  children,
}: IconTileProps): React.ReactElement {
  const classes = ['tile', tone ? `tile--${tone}` : null]
    .filter((v): v is string => Boolean(v))
    .join(' ');

  return (
    <span className={classes}>
      {icon ? <Icon name={icon} size={20} /> : children}
    </span>
  );
}
