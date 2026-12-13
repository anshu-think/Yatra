export function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <div data-placeholder="true">
      <span className="placeholder-tag">Placeholder</span>
      {children}
    </div>
  );
}
