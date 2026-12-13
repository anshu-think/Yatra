import { SectionHeading } from "@/components/motion/SectionHeading";

const STOPS = [
  ["PLACEHOLDER Stop 1: Gathering", "PLACEHOLDER: real process to confirm."],
  ["PLACEHOLDER Stop 2: Preparing", "PLACEHOLDER: real process to confirm."],
  ["PLACEHOLDER Stop 3: Rolling", "PLACEHOLDER: real process to confirm."],
  ["PLACEHOLDER Stop 4: Resting", "PLACEHOLDER: real process to confirm."],
  ["PLACEHOLDER Stop 5: Arriving", "PLACEHOLDER: real process to confirm."],
];

export function Journey() {
  return (
    <ol className="journey">
      {STOPS.map(([title, body], index) => (
        <li key={title} className="journey-stop" data-placeholder="true">
          <span className="journey-node" aria-hidden="true">
            {index + 1}
          </span>
          <div>
            <p className="nav-label">Stop {index + 1}</p>
            <SectionHeading>{title}</SectionHeading>
            <p>{body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
