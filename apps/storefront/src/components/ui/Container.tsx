export function Container({ children }: { children: React.ReactNode }) {
  return <div className="container">{children}</div>;
}

export function Grid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid" data-grid>
      {children}
    </div>
  );
}
