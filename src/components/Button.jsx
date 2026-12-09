import './Button.css';

export default function Button({ children, onClick, variant = 'primary', disabled }) {
  const className = `btn btn-${variant}`;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={className}
    >
      {children}
    </button>
  );
}