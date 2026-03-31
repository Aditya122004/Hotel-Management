/** Generic text / number / email / date input */
export function FormInput({ label, value, onChange, ...rest }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <input
        className="form-input"
        value={value ?? ''}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      />
    </div>
  );
}

/** Generic select */
export function FormSelect({ label, value, onChange, options }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <select
        className="form-select"
        value={value ?? options[0]}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

/** Generic textarea */
export function FormTextarea({ label, value, onChange, rows = 2, placeholder }) {
  return (
    <div className="form-group">
      {label && <label className="form-label">{label}</label>}
      <textarea
        className="form-textarea"
        rows={rows}
        value={value ?? ''}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  );
}
