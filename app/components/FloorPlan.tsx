import { useId, useState } from "react";
import { house, rooms } from "~/content/house";
import { formatMeters } from "~/lib/format";

const SCALE = 100; // SVG units per metre
const PAD = 70;

export function FloorPlan({ compact = false }: { compact?: boolean }) {
  const [activeId, setActiveId] = useState(rooms.find((r) => !r.outside && !r.overhead)?.id ?? rooms[0].id);
  const panelId = useId();
  const active = rooms.find((r) => r.id === activeId)!;

  const extentH = Math.max(...rooms.map((r) => r.y + r.h));
  const vbW = house.widthM * SCALE + PAD * 2;
  const vbH = extentH * SCALE + PAD * 2;
  const W = house.widthM * SCALE;
  const H = house.depthM * SCALE;

  // The loft sits directly above walls, so its dashed outline is inset to stay visible.
  const roomRect = (r: (typeof rooms)[number]) => {
    const inset = r.overhead ? 16 : 0;
    return {
      x: PAD + r.x * SCALE + inset,
      y: PAD + r.y * SCALE + inset,
      width: r.w * SCALE - inset * 2,
      height: r.h * SCALE - inset * 2,
    };
  };

  const plan = (
    <svg
      className="plan__svg"
      viewBox={`0 0 ${vbW} ${vbH}`}
      role="img"
      aria-label={`Tlocrt kuće, ${formatMeters(house.widthM)} × ${formatMeters(house.depthM)}`}
    >
      <defs>
        <pattern id="plan-hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="0" y1="0" x2="0" y2="12" className="plan__hatch" />
        </pattern>
      </defs>
      {/* width dimension */}
      <g className="plan__dim">
        <line x1={PAD} y1={PAD - 34} x2={PAD + W} y2={PAD - 34} />
        <line x1={PAD} y1={PAD - 44} x2={PAD} y2={PAD - 24} />
        <line x1={PAD + W} y1={PAD - 44} x2={PAD + W} y2={PAD - 24} />
        <text x={PAD + W / 2} y={PAD - 44} textAnchor="middle">
          {formatMeters(house.widthM)}
        </text>
      </g>
      {/* depth dimension */}
      <g className="plan__dim">
        <line x1={PAD - 34} y1={PAD} x2={PAD - 34} y2={PAD + H} />
        <line x1={PAD - 44} y1={PAD} x2={PAD - 24} y2={PAD} />
        <line x1={PAD - 44} y1={PAD + H} x2={PAD - 24} y2={PAD + H} />
        <text x={PAD - 46} y={PAD + H / 2} textAnchor="middle" transform={`rotate(-90 ${PAD - 46} ${PAD + H / 2})`}>
          {formatMeters(house.depthM)}
        </text>
      </g>
      {rooms
        .filter((r) => !r.overhead)
        .map((r) => (
          <rect
            key={r.id}
            {...roomRect(r)}
            className={`plan__room${r.outside ? " plan__room--outside" : ""}${r.id === activeId ? " is-active" : ""}`}
            onClick={() => setActiveId(r.id)}
          />
        ))}
      {rooms
        .filter((r) => r.overhead)
        .map((r) => (
          <rect
            key={r.id}
            {...roomRect(r)}
            className={`plan__overhead${r.id === activeId ? " is-active" : ""}`}
            onClick={() => setActiveId(r.id)}
          />
        ))}
      <rect x={PAD} y={PAD} width={W} height={H} className="plan__walls" />
      {rooms
          .filter((r) => !r.overhead)
          .map((r) => {
            const box = roomRect(r);
            return (
              <g key={r.id}>
                {!compact && (
                  <text x={box.x + box.width / 2} y={box.y + box.height / 2} className="plan__label plan__label--full" textAnchor="middle">
                    {r.name}
                    <tspan x={box.x + box.width / 2} dy="1.35em" className="plan__area">
                      {(r.w * r.h).toFixed(1).replace(".", ",")} m²
                    </tspan>
                  </text>
                )}
                <text
                  x={box.x + box.width / 2}
                  y={box.y + box.height / 2}
                  dy="0.35em"
                  className="plan__label plan__label--short"
                  textAnchor="middle"
                >
                  {r.short}
                </text>
              </g>
            );
          })}
    </svg>
  );

  if (compact) return <div className="plan plan--compact">{plan}</div>;

  return (
    <div className="plan">
      <div className="plan__drawing">
        {plan}
        {rooms
          .filter((r) => r.overhead)
          .map((r) => (
            <p key={r.id} className="plan__legend">
              <span className="plan__legend-swatch" aria-hidden="true" />
              {r.name}, iznad prizemlja
            </p>
          ))}
      </div>
      <div className="plan__side">
        <ul className="plan__rooms" role="list" aria-label="Prostorije">
          {rooms.map((r) => (
            <li key={r.id}>
              <button
                type="button"
                aria-pressed={r.id === activeId}
                aria-controls={panelId}
                onClick={() => setActiveId(r.id)}
                onMouseEnter={() => setActiveId(r.id)}
                onFocus={() => setActiveId(r.id)}
              >
                <span>{r.name}</span>
                <span className="plan__rooms-area">{(r.w * r.h).toFixed(1).replace(".", ",")} m²</span>
              </button>
            </li>
          ))}
        </ul>
        <div id={panelId} className="plan__panel" aria-live="polite">
          <h2 className="plan__panel-title">{active.name}</h2>
          <p className="plan__panel-dims">
            {formatMeters(active.w)} × {formatMeters(active.h)}
            {active.overhead ? ", iznad prizemlja" : active.outside ? ", napolju" : ""}
          </p>
          <p>{active.note}</p>
        </div>
      </div>
    </div>
  );
}
