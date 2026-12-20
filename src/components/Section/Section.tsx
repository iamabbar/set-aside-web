import type { ReactNode } from 'react';
import { Button as AriaButton, Link as AriaLink } from 'react-aria-components';
import './Section.css';

export interface SectionProps {
  title: string;
  action?: { label: string; href?: string; onClick?: () => void };
  plain?: boolean;
  children?: ReactNode;
}

export function Section({
  title,
  action,
  plain = false,
  children,
}: SectionProps): React.ReactElement {
  return (
    <section className="sec">
      <div className="sec__head">
        <h2>{title}</h2>
        {action ? (
          action.href ? (
            <AriaLink href={action.href} onPress={() => action.onClick?.()}>
              {action.label}
            </AriaLink>
          ) : (
            <AriaButton
              className="sec__action"
              onPress={() => action.onClick?.()}
            >
              {action.label}
            </AriaButton>
          )
        ) : null}
      </div>
      <div className={plain ? undefined : 'list'}>{children}</div>
    </section>
  );
}
