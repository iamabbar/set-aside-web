import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon/Icon';
import './Note.css';

type NoteTone = 'info' | 'amber' | 'positive' | 'danger';

const NOTE_ICON: Record<NoteTone, IconName> = {
  info: 'info',
  amber: 'warn',
  positive: 'check',
  danger: 'warn',
};

export interface NoteProps {
  tone?: NoteTone;
  children: ReactNode;
}

export function Note({
  tone = 'info',
  children,
}: NoteProps): React.ReactElement {
  return (
    <div
      className={`note note--${tone}`}
      role={tone === 'danger' ? 'alert' : undefined}
    >
      <Icon name={NOTE_ICON[tone]} size={18} />
      <span>{children}</span>
    </div>
  );
}
