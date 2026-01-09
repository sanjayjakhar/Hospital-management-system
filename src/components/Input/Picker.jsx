const Picker = ({ label, value, name, onChange, options = [] }) => {
  const onSelect = (event) => {
    const val = event.target.value;
    if (val) {
      onChange(event.target.value);
    }
  };

  return (
    <div className="inputField">
      <label htmlFor={name}>{label}</label>
      <select onChange={onSelect} name={name} id={name} value={value}>
        <option value="">Select a option</option>
        {options.map((o) => (
          <option value={o.value}>{o.label}</option>
        ))}
      </select>
    </div>
  );
};

export default Picker;
