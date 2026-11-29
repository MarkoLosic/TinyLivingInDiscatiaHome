import { useRef, useState, type FormEvent } from "react";
import { site } from "~/content/site";
import { track } from "~/lib/analytics";

const ENDPOINT = import.meta.env.VITE_FORM_ENDPOINT as string | undefined;

type Errors = Partial<Record<"name" | "email" | "message", string>>;
type Status = "idle" | "sending" | "sent" | "error";

function validate(data: FormData): Errors {
  const errors: Errors = {};
  const name = String(data.get("name") ?? "").trim();
  const email = String(data.get("email") ?? "").trim();
  const message = String(data.get("message") ?? "").trim();
  if (!name) errors.name = "Upišite ime, može i samo nadimak.";
  if (!email) errors.email = "Upišite e-mail adresu; na nju stiže odgovor.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errors.email = "Ova adresa ne izgleda potpuno. Provjerite znak @ i domen.";
  if (message.length < 10) errors.message = "Poruka je prekratka. Napišite bar jednu rečenicu.";
  return errors;
}

export function ContactForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const startedAt = useRef(Date.now());

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Spam traps: a hidden field humans never fill, and a minimum time on the page.
    if (data.get("website") || Date.now() - startedAt.current < 2500) {
      setStatus("sent");
      return;
    }

    const found = validate(data);
    setErrors(found);
    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    if (!ENDPOINT) {
      const subject = encodeURIComponent(String(data.get("subject") || "Poruka sa bloga"));
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")} <${data.get("email")}>`);
      window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
      track("contact_submit", { method: "mailto" });
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      track("contact_submit", { method: "form" });
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="form-done" role="status">
        <h2>Poruka je stigla.</h2>
        <p>Hvala na javljanju. Odgovaram obično u roku od nekoliko dana, ponekad sporije kad nestane signala.</p>
      </div>
    );
  }

  const field = (name: keyof Errors) => ({
    name,
    id: `f-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `f-${name}-error` : undefined,
  });

  return (
    <form className="form" noValidate onSubmit={onSubmit}>
      <div className="form__row">
        <label htmlFor="f-name">Ime</label>
        <input type="text" autoComplete="name" {...field("name")} />
        {errors.name && <p id="f-name-error" className="form__error">{errors.name}</p>}
      </div>
      <div className="form__row">
        <label htmlFor="f-email">E-mail</label>
        <input type="email" autoComplete="email" inputMode="email" {...field("email")} />
        {errors.email && <p id="f-email-error" className="form__error">{errors.email}</p>}
      </div>
      <div className="form__row">
        <label htmlFor="f-subject">
          Tema <span className="form__optional">(nije obavezno)</span>
        </label>
        <input type="text" name="subject" id="f-subject" />
      </div>
      <div className="form__row">
        <label htmlFor="f-message">Poruka</label>
        <textarea rows={6} {...field("message")} />
        {errors.message && <p id="f-message-error" className="form__error">{errors.message}</p>}
      </div>
      <div className="form__trap" aria-hidden="true">
        <label htmlFor="f-website">Ne popunjavajte ovo polje</label>
        <input type="text" name="website" id="f-website" tabIndex={-1} autoComplete="off" />
      </div>
      {status === "error" && (
        <p className="form__error form__error--block" role="alert">
          Slanje nije uspjelo, vjerovatno zbog veze. Pokušajte ponovo ili pišite direktno na{" "}
          <a href={`mailto:${site.email}`}>{site.email}</a>.
        </p>
      )}
      <button type="submit" className="button" disabled={status === "sending"}>
        {status === "sending" ? "Šaljem…" : "Pošalji poruku"}
      </button>
    </form>
  );
}
