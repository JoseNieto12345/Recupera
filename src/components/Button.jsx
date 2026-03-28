export const Button = ({ children, onClick, type = "button", variant = "primary" }) => {
  const styles = variant === "primary" ? "btn-blue" : "btn-green";
  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
};