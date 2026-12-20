import { ToggleButton, ToggleButtonGroup } from 'react-aria-components';
import './Segmented.css';

type Option = string | { value: string; label: string };

export interface SegmentedProps {
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

function optionValue(option: Option): string {
  return typeof option === 'string' ? option : option.value;
}

function optionLabel(option: Option): string {
  return typeof option === 'string' ? option : option.label;
}

export function Segmented({
  options,
  value,
  onChange,
  label,
}: SegmentedProps): React.ReactElement {
  return (
    <ToggleButtonGroup
      className="seg"
      {...(label ? { 'aria-label': label } : {})}
      selectionMode="single"
      disallowEmptySelection
      selectedKeys={[value]}
      onSelectionChange={(keys) => {
        for (const key of keys) {
          if (typeof key === 'string') {
            onChange(key);
          }
        }
      }}
    >
      {options.map((option) => (
        <ToggleButton key={optionValue(option)} id={optionValue(option)}>
          {optionLabel(option)}
        </ToggleButton>
      ))}
    </ToggleButtonGroup>
  );
}
