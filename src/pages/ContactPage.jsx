import { useId, useState } from "react";
import { site, socials, services, whatsappLink, WHATSAPP_MESSAGE } from "../data/site";
import PageHead from "../site/PageHead";
import RoundButton from "../site/RoundButton";
import LocalTime from "../site/LocalTime";
import Footer from "../site/Footer";

const needs = [...services.map((s) => s.title), "Not sure yet"];

/** Builds the message the visitor sends: the standard greeting plus what they filled in. */
function compose({ name, business, need, message }) {
  const details = [`Name: ${name.trim()}`];
  if (business.trim()) details.push(`Business: ${business.trim()}`);
  if (need) details.push(`Need: ${need}`);
  return [WHATSAPP_MESSAGE, details.join("\n"), message.trim()].filter(Boolean).join("\n\n");
}

export default function ContactPage({ ready }) {
  const id = useId();
  const [form, setForm] = useState({ name: "", business: "", need: "", message: "" });
  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    window.open(whatsappLink(compose(form)), "_blank", "noopener");
  };

  const emailHref = () =>
    `mailto:${site.email}?subject=${encodeURIComponent(
      `Project enquiry from ${form.name.trim() || "your website"}`
    )}&body=${encodeURIComponent(compose(form))}`;

  return (
    <>
      <main id="main" tabIndex={-1} className="page">
        <PageHead ready={ready} lines={["Let's start a", "project together"]}>
          <img
            className="page-head__avatar"
            src={site.portrait.headshot}
            width="220"
            height="220"
            alt=""
            decoding="async"
          />
        </PageHead>

        <section className="contact section" aria-label="Contact">
          <form className="contact__form" onSubmit={onSubmit}>
            <div className="field">
              <span className="field__num">01</span>
              <label htmlFor={`${id}-name`}>What's your name?</label>
              <input
                id={`${id}-name`}
                name="name"
                autoComplete="name"
                required
                placeholder="Your name *"
                value={form.name}
                onChange={set("name")}
              />
            </div>

            <div className="field">
              <span className="field__num">02</span>
              <label htmlFor={`${id}-business`}>What's your business?</label>
              <input
                id={`${id}-business`}
                name="business"
                autoComplete="organization"
                placeholder="Clinic, restaurant, shop, startup..."
                value={form.business}
                onChange={set("business")}
              />
            </div>

            <fieldset className="field">
              <span className="field__num">03</span>
              <legend>What do you need?</legend>
              <div className="chips chips--wrap">
                {needs.map((n) => (
                  <label key={n} className={`chip ${form.need === n ? "is-active" : ""}`}>
                    <input
                      type="radio"
                      name="need"
                      value={n}
                      checked={form.need === n}
                      onChange={set("need")}
                      className="sr-only"
                    />
                    {n}
                  </label>
                ))}
              </div>
            </fieldset>

            <div className="field">
              <span className="field__num">04</span>
              <label htmlFor={`${id}-message`}>Your message</label>
              <textarea
                id={`${id}-message`}
                name="message"
                required
                rows={4}
                placeholder="Tell me what eats your time each week, or what you want to build *"
                value={form.message}
                onChange={set("message")}
              />
            </div>

            <div className="contact__send">
              <RoundButton as="button" type="submit" variant="accent" shape="circle" className="contact__submit">
                Send on
                <br />
                WhatsApp
              </RoundButton>
              <p className="contact__alt">
                Prefer email?{" "}
                <a className="text-link" href={emailHref()}>
                  Send it by email
                </a>
              </p>
            </div>
          </form>

          <aside className="contact__details" aria-label="Contact details">
            <div>
              <p className="eyebrow">Contact details</p>
              <ul>
                <li>
                  <a className="contact__link" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </li>
                <li>
                  <a className="contact__link" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                    {site.phone}
                  </a>
                </li>
                <li>
                  <a className="contact__link" href={site.whatsappUrl} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Based in</p>
              <ul>
                <li>{site.location}</li>
                <li>
                  <LocalTime />
                </li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">Socials</p>
              <ul>
                {socials.map((s) => (
                  <li key={s.name}>
                    <a className="contact__link" href={s.url} target="_blank" rel="noopener noreferrer">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </section>
      </main>
      <Footer compact />
    </>
  );
}
