const STOPS = [
  "PLACEHOLDER Stop 1: Gathering",
  "PLACEHOLDER Stop 2: Preparing",
  "PLACEHOLDER Stop 3: Rolling",
  "PLACEHOLDER Stop 4: Resting",
  "PLACEHOLDER Stop 5: Arriving",
];

export function Journey() {
  return (
    <ol className="journey">
      {STOPS.map((title, index) => (
        <li key={title} className="journey-stop">
          <p className="nav-label">Stop {index + 1}</p>
          <h2>{title}</h2>
          <p data-placeholder="true">PLACEHOLDER: real process to confirm.</p>
        </li>
      ))}
    </ol>
  );
}
