"use client";

import { useState } from "react";
import { m } from "motion/react";
import { waLink } from "@/lib/site";

type T = {
  label: string;
  options: string[];
  modeLabel: string;
  modes: string[];
  /** The same choices as they read inside the message sentence */
  modeMsg: string[];
  send: string;
  template: string;
};

/** The one live thing: choose a session and a place, and the WhatsApp message writes itself. */
export default function Composer({ t }: { t: T }) {
  const [s, setS] = useState(0);
  const [mode, setMode] = useState(0);
  const msg = t.template.replace("{session}", t.options[s]).replace("{mode}", t.modeMsg[mode]);

  return (
    <div className="flex flex-col gap-5">
      <Choice legend={t.label} options={t.options} value={s} onChange={setS} name="session" />
      <Choice legend={t.modeLabel} options={t.modes} value={mode} onChange={setMode} name="mode" />
      {/* The live region stays mounted so screen readers announce each new message; only the text re-animates */}
      <div aria-live="polite" className="bg-paper-2 p-4 text-body leading-[1.55] text-ink-dark">
        <m.p
          key={msg}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
        >
          {msg}
        </m.p>
      </div>
      <a href={waLink(msg)} target="_blank" rel="noopener" className="btn btn-wine w-full">
        <WhatsAppIcon />
        {t.send}
      </a>
    </div>
  );
}

function Choice({
  legend,
  options,
  value,
  onChange,
  name,
}: {
  legend: string;
  options: string[];
  value: number;
  onChange: (n: number) => void;
  name: string;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-small text-soft-dark">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o, i) => (
          <label
            key={o}
            className={`relative inline-flex min-h-11 cursor-pointer items-center rounded-full px-4 py-2 font-display text-small leading-tight transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-wine ${
              value === i ? "bg-wine text-ink" : "bg-paper-2 text-ink-dark [@media(hover:hover)]:hover:bg-accent-hi"
            }`}
          >
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === i}
              onChange={() => onChange(i)}
            />
            {o}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" className="size-5" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.1c-.24.68-1.42 1.32-1.95 1.36-.5.05-.98.23-3.3-.69-2.78-1.1-4.55-3.96-4.69-4.14-.13-.18-1.12-1.49-1.12-2.85 0-1.35.71-2.02.96-2.3.25-.27.55-.34.73-.34l.52.01c.17 0 .4-.06.62.48.24.56.8 1.94.86 2.08.07.14.12.3.02.48-.09.18-.14.3-.27.46l-.41.48c-.14.14-.28.29-.12.57.16.27.71 1.17 1.53 1.9 1.05.94 1.94 1.23 2.21 1.37.28.14.44.11.6-.07.17-.18.69-.8.88-1.08.18-.27.37-.23.62-.14.25.09 1.6.76 1.87.9.28.13.46.2.53.32.07.11.07.66-.17 1.32Z" />
    </svg>
  );
}
