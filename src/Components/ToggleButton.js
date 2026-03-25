export function ToggleButton({ Action, children }) {
  return (
    <button className="btn-toggle" onClick={() => Action((open) => !open)}>
      {children}
    </button>
  );
}
