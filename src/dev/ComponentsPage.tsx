import { AmountField } from '../components/AmountField/AmountField';
import { Banner } from '../components/Banner/Banner';
import { Button } from '../components/Button/Button';
import { Chip } from '../components/Chip/Chip';
import { Icon, ICON_NAMES } from '../components/Icon/Icon';
import { IconButton } from '../components/IconButton/IconButton';
import { Logo } from '../components/Logo/Logo';
import { Note } from '../components/Note/Note';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { TextArea } from '../components/TextArea/TextArea';
import { TextField } from '../components/TextField/TextField';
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

      <section className="dev-section">
        <h2>Chip</h2>
        <div className="dev-row">
          <Chip status="covered" />
          <Chip status="ontrack" />
          <Chip status="short" />
          <Chip status="paid" />
          <Chip status="late">4 days late</Chip>
          <Chip status="pending" />
          <Chip status="expense" />
          <Chip status="income" />
          <Chip status="bill" />
          <Chip status="debt" />
        </div>
      </section>

      <section className="dev-section">
        <h2>ProgressBar</h2>
        <div className="dev-row">
          <div className="dev-progress-cell">
            <ProgressBar value={550} max={900} label="$550 of $900" />
          </div>
        </div>
        <div className="dev-row">
          <div className="dev-progress-cell">
            <ProgressBar value={1} max={4} tone="amber" />
          </div>
        </div>
        <div className="dev-row">
          <div className="dev-progress-cell">
            <ProgressBar value={1} max={1} tone="positive" thin />
          </div>
        </div>
      </section>

      <section className="dev-section">
        <h2>Note</h2>
        <div className="dev-row">
          <Note tone="info">
            Put aside $175 on each of your next 2 paydays.
          </Note>
        </div>
        <div className="dev-row">
          <Note tone="amber">You&apos;ll be $18 short.</Note>
        </div>
        <div className="dev-row">
          <Note tone="positive">This settles it.</Note>
        </div>
        <div className="dev-row">
          <Note tone="danger">This bill is 4 days late.</Note>
        </div>
      </section>

      <section className="dev-section">
        <h2>Banner</h2>
        <div className="dev-row">
          <Banner>That email and password don&apos;t match.</Banner>
        </div>
        <div className="dev-row">
          <Banner tone="success">Your account is ready.</Banner>
        </div>
      </section>

      <section className="dev-section">
        <h2>TextField</h2>
        <div className="dev-row">
          <div className="dev-field-cell">
            <TextField label="Email" placeholder="you@example.com" />
          </div>
          <div className="dev-field-cell">
            <TextField label="Password" type="password" icon="lock" />
          </div>
          <div className="dev-field-cell">
            <TextField label="Name" error="Use at least 3 characters" />
          </div>
          <div className="dev-field-cell">
            <TextField label="Category" optional hint="Leave blank to skip" />
          </div>
          <div className="dev-field-cell">
            <TextField label="Email" readOnlyValue="you@example.com" />
          </div>
          <div className="dev-field-cell">
            <TextField
              label="Disabled"
              disabled
              placeholder="Can't edit this"
            />
          </div>
        </div>
      </section>

      <section className="dev-section">
        <h2>AmountField</h2>
        <div className="dev-row">
          <div className="dev-field-cell">
            <AmountField />
          </div>
          <div className="dev-field-cell">
            <AmountField
              label="Starting balance"
              error="Enter an amount over $0"
            />
          </div>
        </div>
      </section>

      <section className="dev-section">
        <h2>TextArea</h2>
        <div className="dev-row">
          <div className="dev-field-cell">
            <TextArea label="Note" placeholder="Add a note" />
          </div>
          <div className="dev-field-cell">
            <TextArea label="Note" error="Keep it under 200 characters" />
          </div>
        </div>
      </section>
    </div>
  );
}
