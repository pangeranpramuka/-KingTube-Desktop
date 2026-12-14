import { Chip } from "../ui/Chip";

export interface HomeChipOption {
  key: string;
  label: string;
}

interface HomeChipRowProps {
  chips: HomeChipOption[];
  selected: string;
  onSelect: (key: string) => void;
}

export function HomeChipRow({ chips, selected, onSelect }: HomeChipRowProps) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex gap-2 overflow-x-auto min-w-0 flex-1">
        {chips.map((chip) => (
          <Chip key={chip.key} active={chip.key === selected} onClick={() => onSelect(chip.key)}>
            {chip.label}
          </Chip>
        ))}
      </div>
      <div className="hidden md:flex shrink-0 items-center gap-1.5 rounded-full border border-outline-soft/60 bg-surface-container-high/60 px-3 py-1 text-xs font-medium text-chrome-neutral-300 shadow-sm backdrop-blur-sm">
        <span className="font-semibold text-primary">KingTube</span>
        <span className="text-chrome-neutral-400">by Pangeran Pramuka Dev</span>
      </div>
    </div>
  );
}
