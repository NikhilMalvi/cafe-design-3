/**
 * Quiet editorial specification strip replacing decorative hero widgets and loud marquee.
 * Zero floating beans, zero cartoon cup SVGs, zero scroll-velocity gimmicks.
 */
export function HouseIndexBar() {
  const entries = [
    { label: 'Roast schedule', value: 'Tue and Fri, 12 kg copper drum' },
    { label: 'Deck oven', value: 'Cardamom buns pulled at 6:00 AM' },
    { label: 'Mission Courtyard', value: 'Daily, 6:45 AM to 6:00 PM' },
    { label: 'Open cupping', value: 'Every Friday at 2:00 PM' },
  ];

  return (
    <div className="bg-card border-b hairline">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x hairline">
        {entries.map((item) => (
          <div key={item.label} className="py-5 sm:px-6 first:sm:pl-0 last:sm:pr-0">
            <p className="text-[12px] text-muted">{item.label}</p>
            <p className="text-[14px] font-medium text-espresso mt-1 tabular-nums">
              {item.value}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
