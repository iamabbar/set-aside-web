import { useState } from 'react';
import { Banner } from '../components/Banner/Banner';
import { Button } from '../components/Button/Button';
import { ChoiceChips } from '../components/ChoiceChips/ChoiceChips';
import { Chip } from '../components/Chip/Chip';
import { FilterChip } from '../components/FilterChip/FilterChip';
import { Icon, ICON_NAMES } from '../components/Icon/Icon';
import { IconButton } from '../components/IconButton/IconButton';
import { Logo } from '../components/Logo/Logo';
import { Note } from '../components/Note/Note';
import { PaydayPicker } from '../components/PaydayPicker/PaydayPicker';
import { ProgressBar } from '../components/ProgressBar/ProgressBar';
import { Segmented } from '../components/Segmented/Segmented';
import './ComponentsPage.css';

export function ComponentsPage(): React.ReactElement {
  const [segmentedValue, setSegmentedValue] = useState('expense');
  const [choiceChipsValue, setChoiceChipsValue] = useState(['groceries']);
  const [paydayValue, setPaydayValue] = useState(30);
  const [filterChipActive, setFilterChipActive] = useState(true);

  const toggleChoiceChip = (id: string): void => {
    setChoiceChipsValue((current) =>
      current.includes(id)
        ? current.filter((value) => value !== id)
        : [...current, id],
    );
  };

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
        <h2>Segmented</h2>
        <div className="dev-row">
          <div className="dev-field-cell">
            <Segmented
              label="Type"
              options={[
                { value: 'expense', label: 'Expense' },
                { value: 'income', label: 'Income' },
              ]}
              value={segmentedValue}
              onChange={setSegmentedValue}
            />
          </div>
        </div>
      </section>

      <section className="dev-section">
        <h2>ChoiceChips</h2>
        <div className="dev-row">
          <ChoiceChips
            label="Category"
            multiple
            options={['groceries', 'rent', 'transport', 'fun']}
            value={choiceChipsValue}
            onChange={toggleChoiceChip}
            onAdd={() => {}}
          />
        </div>
      </section>

      <section className="dev-section">
        <h2>PaydayPicker</h2>
        <div className="dev-row">
          <PaydayPicker value={paydayValue} onChange={setPaydayValue} />
        </div>
      </section>

      <section className="dev-section">
        <h2>FilterChip</h2>
        <div className="dev-row">
          <FilterChip
            active={filterChipActive}
            onClick={() => setFilterChipActive((current) => !current)}
          >
            This month
          </FilterChip>
          <FilterChip icon="calendar" caret>
            Date range
          </FilterChip>
          <FilterChip onRemove={() => {}}>Groceries</FilterChip>
          <FilterChip disabled>Disabled</FilterChip>
        </div>
      </section>
    </div>
  );
}
