const PRESETS = [
  { label: "7 Days", days: 7 },
  { label: "14 Days", days: 14 },
  { label: "30 Days", days: 30 },
  { label: "All", days: null },
];

export default function RangePicker({
  dark,
  preset,
  setPreset,
  startDate,
  setStartDate,
  endDate,
  setEndDate,
  useCustom,
  setUseCustom,
  count,
}) {
  function getBtnClass(isActive) {
    return `px-4 py-1.5 rounded-full text-sm border transition
      ${
        isActive
          ? dark
            ? "bg-orange-400 text-black border-orange-400"
            : "bg-teal-600 text-white border-teal-600"
          : dark
          ? "border-neutral-700 text-gray-400 hover:bg-neutral-800"
          : "border-gray-300 text-gray-600 hover:bg-gray-100"
      }`;
  }

  return (
    <div
      className={`rounded-2xl p-5 mb-5 border ${
        dark
          ? "bg-neutral-900 border-neutral-800"
          : "bg-white border-gray-200"
      }`}
    >
      <p
        className={`text-xs tracking-widest ${
          dark ? "text-orange-400" : "text-teal-600"
        }`}
      >
        QUICK RANGE
      </p>

      <div className="flex flex-wrap gap-2 mt-3">
        {PRESETS.map(({ label, days }) => (
          <button
            key={label}
            className={getBtnClass(!useCustom && preset === days)}
            onClick={() => {
              setPreset(days);
              setUseCustom(false);
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div
        className={`h-px my-4 ${
          dark ? "bg-neutral-800" : "bg-gray-200"
        }`}
      />

      <p
        className={`text-xs tracking-widest ${
          dark ? "text-orange-400" : "text-teal-600"
        }`}
      >
        CUSTOM RANGE
      </p>

      <div className="flex flex-wrap items-center gap-3 mt-3">
        <input
          type="date"
          value={startDate}
          onChange={(e) => {
            setStartDate(e.target.value);
            setUseCustom(true);
          }}
          className={`px-3 py-2 rounded-md text-sm border outline-none
            ${
              dark
                ? "bg-neutral-800 border-neutral-700 text-white"
                : "bg-gray-50 border-gray-300 text-gray-800"
            }`}
        />

        <span className={dark ? "text-gray-400" : "text-gray-500"}>
          →
        </span>

        <input
          type="date"
          value={endDate}
          onChange={(e) => {
            setEndDate(e.target.value);
            setUseCustom(true);
          }}
          className={`px-3 py-2 rounded-md text-sm border outline-none
            ${
              dark
                ? "bg-neutral-800 border-neutral-700 text-white"
                : "bg-gray-50 border-gray-300 text-gray-800"
            }`}
        />

        {useCustom && (
          <button
            onClick={() => {
              setStartDate("");
              setEndDate("");
              setUseCustom(false);
            }}
            className={getBtnClass(false)}
          >
            Clear
          </button>
        )}
      </div>

      <p
        className={`text-xs mt-4 ${
          dark ? "text-gray-500" : "text-gray-500"
        }`}
      >
        Showing {count} record{count !== 1 ? "s" : ""}
      </p>
    </div>
  );
}