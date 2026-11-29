import { useEffect, useState } from "react";
import { analyticsEnabled, loadAnalytics, readConsent, writeConsent } from "~/lib/analytics";

export function ConsentBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    const consent = readConsent();
    if (consent === "granted") loadAnalytics();
    else if (consent === null) setVisible(true);
  }, []);

  if (!visible) return null;

  const choose = (value: "granted" | "denied") => {
    writeConsent(value);
    setVisible(false);
  };

  return (
    <div className="consent" role="region" aria-label="Kolačići">
      <p>Koristim Google Analytics da vidim koji se zapisi čitaju. Ništa se ne prati bez vaše dozvole.</p>
      <div className="consent__actions">
        <button type="button" className="button button--small" onClick={() => choose("granted")}>
          Dozvoli
        </button>
        <button type="button" className="button button--small button--quiet" onClick={() => choose("denied")}>
          Ne, hvala
        </button>
      </div>
    </div>
  );
}
