import "./input.css";

const Input = ({ label, type, value, name, onChange, placeholder }) => {
  const onChangeHandler = (e) => {
    onChange(e.target.value);
  };

  return (
    <div className="inputField">
      <label htmlFor={name}>{label}</label>
      <input
        id={name}
        type={type ?? "text"}
        name={name}
        value={value}
        onChange={onChangeHandler}
        placeholder={placeholder}
      />
    </div>
  );
};

export default Input;
