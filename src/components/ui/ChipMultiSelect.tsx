"use client";

export interface OptionItem {
  label: string;
  value: string;
}

interface ChipMultiSelectProps {
  label?: string;
  options: (string | OptionItem)[];
  selected?: string[];
  onChange: (selected: string[]) => void;
  className?: string;
}

export default function ChipMultiSelect({
  label,
  options,
  selected = [],
  onChange,
  className = "",
}: ChipMultiSelectProps) {
  const toggleOption = (val: string) => {
    if (selected.includes(val)) {
      onChange(selected.filter((item) => item !== val));
    } else {
      onChange([...selected, val]);
    }
  };

  const normalizedOptions: OptionItem[] = options.map((opt) =>
    typeof opt === "string" ? { label: opt, value: opt } : opt
  );

  return (
    <div className={`space-y-2 ${className}`}>
      {label && (
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-[#1F2320]/60">
            {label}
          </span>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={() => onChange([])}
              className="text-[11px] font-medium text-[#14532D] hover:underline"
            >
              Clear
            </button>
          )}
        </div>
      )}

      <div className="flex flex-wrap gap-1.5">
        {normalizedOptions.map((opt) => {
          const isSelected = selected.includes(opt.value);
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => toggleOption(opt.value)}
              className={`rounded-full px-3 py-1 text-xs font-medium transition-all active:scale-95 ${
                isSelected
                  ? "bg-[#14532D] text-[#FAFAF8] shadow-xs"
                  : "border border-[#14532D]/15 bg-white text-[#1F2320]/70 hover:border-[#14532D]/30 hover:bg-[#14532D]/5"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
