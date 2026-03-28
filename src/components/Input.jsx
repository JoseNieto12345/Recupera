export const Input = ({ value, onChange, placeholder, error }) => (
  <div>
    <input 
      type="text" 
      value={value} 
      onChange={onChange} 
      placeholder={placeholder}
      className={error ? "border-red" : ""}
    />
    {error && <p style={{ color: 'red' }}>{error}</p>}
  </div>
);