const items = [
  'Resolute Elevator System', 'Resolute ALTUS', 'Resolute CATALYST',
  'Modernization', 'Maintenance', 'Design Studio',
];

export default function Ticker() {
  return (
    <div className="ticker">
      <div>
        {[...items, ...items].map((t, i) => (
          <span key={i}>{t}</span>
        ))}
      </div>
    </div>
  );
}
