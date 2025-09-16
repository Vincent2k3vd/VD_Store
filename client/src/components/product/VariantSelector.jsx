const VariantSelector = ({
  optionName,
  options,
  selectedOptions,
  setSelectedOptions,
}) => (
  <div className="space-y-4">
    <h4 className="text-lg font-semibold text-slate-900">{optionName}:</h4>
    <div className="grid grid-cols-5 gap-3">
      {options.map((val) => (
        <button
          key={val.value_id}
          onClick={() =>
            setSelectedOptions((prev) => ({
              ...prev,
              [optionName]: val.value_id,
            }))
          }
          className={`p-2 rounded-xl border-2 text-center transition-all duration-300 ${
            selectedOptions[optionName] === val.value_id
              ? "border-blue-500 bg-blue-50 text-blue-700 shadow-md"
              : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
          }`}
        >
          <div className="font-medium">{val.value_name}</div>
        </button>
      ))}
    </div>
  </div>
);

export default VariantSelector;
