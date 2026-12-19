import { Button } from '../components/Button/Button';
import { Icon, ICON_NAMES } from '../components/Icon/Icon';
import { IconButton } from '../components/IconButton/IconButton';
import { Logo } from '../components/Logo/Logo';
import './ComponentsPage.css';

export function ComponentsPage(): React.ReactElement {
  return (
    <div className="dev-page">
      <section className="dev-section">
        <h2>Logo</h2>
        <div className="dev-row">
          <Logo />
          <Logo mark />
          <Logo small />
        </div>
      </section>

      <section className="dev-section">
        <h2>Icon</h2>
        <div className="dev-icon-grid">
          {ICON_NAMES.map((name) => (
            <div className="dev-icon-item" key={name}>
              <Icon name={name} />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="dev-section">
        <h2>Button</h2>
        <div className="dev-row">
          <div className="dev-button-cell">
            <Button variant="primary">Save expense</Button>
          </div>
          <div className="dev-button-cell">
            <Button variant="accent">Pay $900.00 now</Button>
          </div>
          <div className="dev-button-cell">
            <Button variant="ghost">Create an account</Button>
          </div>
          <div className="dev-button-cell">
            <Button variant="text">Skip for now</Button>
          </div>
          <div className="dev-button-cell">
            <Button variant="danger">Delete category</Button>
          </div>
          <div className="dev-button-cell">
            <Button variant="danger-solid">Delete</Button>
          </div>
        </div>
        <div className="dev-row">
          <div className="dev-button-cell">
            <Button size="md">Medium</Button>
          </div>
          <div className="dev-button-cell">
            <Button size="sm">Small</Button>
          </div>
          <div className="dev-button-cell">
            <Button icon="plus">Add category</Button>
          </div>
          <div className="dev-button-cell">
            <Button loading>Saving…</Button>
          </div>
          <div className="dev-button-cell">
            <Button disabled>Disabled</Button>
          </div>
          <div className="dev-button-cell">
            <Button href="/dev/components">Link button</Button>
          </div>
        </div>
      </section>

      <section className="dev-section">
        <h2>IconButton</h2>
        <div className="dev-row">
          <IconButton icon="menu" label="Open menu" />
          <IconButton icon="x" label="Close" outlined />
          <IconButton icon="trash" label="Delete" disabled />
        </div>
      </section>
    </div>
  );
}
