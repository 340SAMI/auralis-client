"use client";

interface RangeSliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  value?: { min?: number; max?: number };
  onChange: (value: { min?: number; max?: number }) => void;
  className?: string;
}

export default function RangeSlider({
  label,
  min,
  max,
  step = 1,
  unit = "",
  value = {},
  onChange,
  className = "",
}: RangeSliderProps) {
  const currentMin = value.min ?? min;
  const currentMax = value.max ?? max;

  const handleMinChange = (val: number) => {
    const newMin = Math.min(val, currentMax);
    onChange({
      min: newMin === min ? undefined : newMin,
      max: value.max,
    });
  };

  const handleMaxChange = (val: number) => {
    const newMax = Math.max(val, currentMin);
    onChange({
      min: value.min,
      max: newMax === max ? undefined : newMax,
    });
  };

  const hasFilter = value.min !== undefined || value.max !== undefined;

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#1F2320]/60">
          {label}
        </span>
        {hasFilter && (
          <button
            type="button"
            onClick={() => onChange({ min: undefined, max: undefined })}
            className="text-[11px] font-medium text-[#14532D] hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      <div className="flex items-center gap-2">
        <div className="flex-1">
          <span className="mb-1 block text-[10px] text-[#1F2320]/50">Min ({unit})</span>
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={currentMin}
            onChange={(e) => handleMinChange(Number(e.target.value))}
            className="w-full rounded-lg border border-[#14532D]/15 bg-white px-2.5 py-1.5 text-xs text-[#1F2320] focus:border-[#14532D] focus:outline-hidden"
          />
        </div>
        <span className="mt-4 text-xs text-[#1F2320]/40">–</span>
        <div className="flex-1">
          <span className="mb-1 block text-[10px] text-[#1F2320]/50">Max ({unit})</span>
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={currentMax}
            onChange={(e) => handleMaxChange(Number(e.target.value))}
            className="w-full rounded-lg border border-[#14532D]/15 bg-white px-2.5 py-1.5 text-xs text-[#1F2320] focus:border-[#14532D] focus:outline-hidden"
          />
        </div>
      </div>
    </div>
  );
}
