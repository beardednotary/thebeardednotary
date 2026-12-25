"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { buildStateRows, formatPrice, getStateNotes, parsePrice, type PriceRow } from "../lib/priceSheet";
import { stateFees } from "../lib/stateFees";

const STORAGE_KEY = "price-sheet-maker-v1";

type Mode = "sheet" | "quote";
type Row = PriceRow & { id: number };
type QuoteLine = { id: number; service: string; quantity: number; price: string; cap?: number };
type Business = { name: string; phone: string; email: string; website: string; area: string };
type QuoteDetails = { customer: string; appointment: string; validUntil: string; notes: string };

const EMPTY_BUSINESS: Business = { name: "", phone: "", email: "", website: "", area: "" };
const EMPTY_QUOTE: QuoteDetails = { customer: "", appointment: "", validUntil: "", notes: "" };
const DEFAULT_FOOTER =
  "Travel is a separate fee, agreed on before the appointment. I am not an attorney and cannot give legal advice.";

const ACCENTS = [
  { name: "Navy", value: "#1a2332" },
  { name: "Blue", value: "#1d4e89" },
  { name: "Green", value: "#1f5c43" },
  { name: "Burgundy", value: "#7a2433" },
];

const inputClass = "w-full border border-gray-300 bg-white px-3 py-2 text-gray-900";

function track(action: string, mode: Mode, state: string) {
  // Never send what was typed; only which button was used.
  window.gtag?.("event", "price_sheet_maker", { tool_action: action, tool_mode: mode, tool_state: state || "none" });
}

function displayPrice(value: string) {
  const amount = parsePrice(value);
  return amount === null ? value.trim() : formatPrice(amount);
}

function displayDate(value: string) {
  if (!value) {
    return "";
  }
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
}

function dollars(value: number) {
  return value.toLocaleString("en-US", { style: "currency", currency: "USD" });
}

function lineTotal(line: QuoteLine) {
  return (parsePrice(line.price) ?? 0) * line.quantity;
}

function text(value: unknown) {
  return typeof value === "string" ? value : "";
}

function CapWarning({ price, cap }: { price: string; cap?: number }) {
  const amount = parsePrice(price);
  if (cap === undefined || amount === null || amount <= cap) {
    return null;
  }
  return (
    <p role="alert" className="mt-1 text-sm font-semibold text-red-700">
      Over the state maximum of {formatPrice(cap)}.
    </p>
  );
}

function TextField({
  label,
  value,
  onChange,
  type = "text",
  placeholder,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
  placeholder?: string;
}) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm font-semibold text-notary-navy">{label}</span>
      <input
        type={type}
        value={value}
        placeholder={placeholder}
        onChange={(event) => onChange(event.target.value)}
        className={inputClass}
      />
    </label>
  );
}

export default function PriceSheetMaker() {
  const nextId = useRef(1);
  const [mode, setMode] = useState<Mode>("sheet");
  const [state, setState] = useState("");
  const [business, setBusiness] = useState<Business>(EMPTY_BUSINESS);
  const [rows, setRows] = useState<Row[]>([]);
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [quote, setQuote] = useState<QuoteDetails>(EMPTY_QUOTE);
  const [footer, setFooter] = useState(DEFAULT_FOOTER);
  const [accent, setAccent] = useState(ACCENTS[0].value);
  const [ready, setReady] = useState(false);
  const [copyStatus, setCopyStatus] = useState("");

  function withIds(items: PriceRow[]): Row[] {
    return items.map((item) => ({ ...item, id: nextId.current++ }));
  }

  // Load the saved price sheet from this device. Quotes hold customer details, so they are never saved.
  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "null");
      if (saved && typeof saved === "object") {
        const b = saved.business ?? {};
        setBusiness({ name: text(b.name), phone: text(b.phone), email: text(b.email), website: text(b.website), area: text(b.area) });
        const slug = stateFees.some((entry) => entry.slug === saved.state) ? saved.state : "";
        setState(slug);
        if (Array.isArray(saved.rows)) {
          // Take caps from today's rules, not the saved copy, so a changed state maximum shows up.
          const current = slug ? buildStateRows(slug, new Date()) : [];
          setRows(
            withIds(
              saved.rows.map((item: Partial<PriceRow>) => ({
                service: text(item?.service),
                price: text(item?.price),
                unit: text(item?.unit),
                kind: item?.kind === "state-fee" || item?.kind === "travel" || item?.kind === "extra" ? item.kind : "custom",
                cap: item?.kind === "custom" ? undefined : current.find((entry) => entry.service === item?.service)?.cap,
              })),
            ),
          );
        }
        if (typeof saved.footer === "string") setFooter(saved.footer);
        if (ACCENTS.some((color) => color.value === saved.accent)) setAccent(saved.accent);
      }
    } catch {
      // Nothing saved, or storage is unavailable.
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) {
      return;
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ business, state, rows, footer, accent }));
    } catch {
      // Storage unavailable; the tool still works for this visit.
    }
  }, [ready, business, state, rows, footer, accent]);

  function changeState(slug: string) {
    setState(slug);
    // Keep rows the notary wrote; replace everything that came from the old state.
    const custom = rows.filter((item) => item.kind === "custom");
    const names = new Set(custom.map((item) => item.service));
    const fresh = slug ? buildStateRows(slug, new Date()).filter((item) => !names.has(item.service)) : [];
    setRows([...withIds(fresh), ...custom]);
    // Quote lines carry the old state's limits, so start them over.
    setLines([]);
  }

  function updateRow(id: number, change: Partial<PriceRow>) {
    setRows((current) =>
      current.map((item) => (item.id === id ? { ...item, ...change, kind: item.kind === "extra" ? "custom" : item.kind } : item)),
    );
  }

  function addToQuote(item: Row) {
    setLines((current) => [
      ...current,
      {
        id: nextId.current++,
        service: item.unit && !item.service.includes("each additional") ? `${item.service} (${item.unit})` : item.service,
        quantity: 1,
        price: parsePrice(item.price) === null ? "" : item.price,
        cap: item.cap,
      },
    ]);
  }

  // California's $15 maximum becomes $20 for appointments from January 1, 2027.
  function capOnDate(cap?: number) {
    return state === "california" && cap === 15 && quote.appointment >= "2027-01-01" ? 20 : cap;
  }

  function updateLine(id: number, change: Partial<QuoteLine>) {
    setLines((current) => current.map((line) => (line.id === id ? { ...line, ...change } : line)));
  }

  function startOver() {
    if (!window.confirm("Clear everything you entered?")) {
      return;
    }
    setBusiness(EMPTY_BUSINESS);
    setState("");
    setRows([]);
    setLines([]);
    setQuote(EMPTY_QUOTE);
    setFooter(DEFAULT_FOOTER);
    setAccent(ACCENTS[0].value);
  }

  const printableRows = rows.filter((item) => item.service.trim() && item.price.trim());
  const printableLines = lines.filter((line) => line.service.trim());
  const missingPrice = printableLines.some((line) => parsePrice(line.price) === null);
  const total = printableLines.reduce((sum, line) => sum + lineTotal(line), 0);
  const hasContent = mode === "sheet" ? printableRows.length > 0 : printableLines.length > 0 && !missingPrice;
  const contact = [business.phone, business.email, business.website].map((item) => item.trim()).filter(Boolean);
  const businessName = business.name.trim() || "Your Business Name";
  const stateName = stateFees.find((entry) => entry.slug === state)?.name;

  function asText() {
    const out = [businessName, ...contact];
    if (business.area.trim()) out.push(`Serving ${business.area.trim()}`);
    out.push("");
    if (mode === "sheet") {
      out.push("PRICE LIST");
      printableRows.forEach((item) => out.push(`${item.service}: ${displayPrice(item.price)}${item.unit ? ` ${item.unit}` : ""}`));
    } else {
      out.push("QUOTE");
      if (quote.customer.trim()) out.push(`For: ${quote.customer.trim()}`);
      if (quote.appointment) out.push(`Appointment: ${displayDate(quote.appointment)}`);
      printableLines.forEach((line) =>
        out.push(
          line.quantity === 1
            ? `${line.service}: ${dollars(lineTotal(line))}`
            : `${line.service}: ${line.quantity} x ${displayPrice(line.price)} = ${dollars(lineTotal(line))}`,
        ),
      );
      out.push(`Total: ${dollars(total)}`);
      if (quote.validUntil) out.push(`Good through ${displayDate(quote.validUntil)}`);
      if (quote.notes.trim()) out.push("", quote.notes.trim());
    }
    if (footer.trim()) out.push("", footer.trim());
    return out.join("\n");
  }

  async function copyText() {
    try {
      await navigator.clipboard.writeText(asText());
      setCopyStatus("Copied. Paste it into a text or email.");
      track("copy", mode, state);
    } catch {
      setCopyStatus("Your browser blocked copying. Try Print or save as PDF.");
    }
  }

  function print() {
    track("print", mode, state);
    window.print();
  }

  const documentView = (
    <div className="bg-white text-gray-900">
      <div
        className="px-6 py-5 text-white"
        style={{ backgroundColor: accent, printColorAdjust: "exact", WebkitPrintColorAdjust: "exact" }}
      >
        <p className="break-words text-2xl font-bold">{businessName}</p>
        {contact.length > 0 ? <p className="mt-1 break-words text-sm">{contact.join("  |  ")}</p> : null}
        {business.area.trim() ? <p className="mt-1 break-words text-sm">Serving {business.area.trim()}</p> : null}
      </div>

      <div className="px-6 py-5">
        <p className="mb-3 text-xl font-bold" style={{ color: accent }}>
          {mode === "sheet" ? "Price List" : "Quote"}
        </p>

        {mode === "quote" && (quote.customer.trim() || quote.appointment || quote.validUntil) ? (
          <div className="mb-4 text-sm">
            {quote.customer.trim() ? <p className="break-words"><strong>For:</strong> {quote.customer.trim()}</p> : null}
            {quote.appointment ? <p><strong>Appointment:</strong> {displayDate(quote.appointment)}</p> : null}
            {quote.validUntil ? <p><strong>Good through:</strong> {displayDate(quote.validUntil)}</p> : null}
          </div>
        ) : null}

        {mode === "sheet" ? (
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              {printableRows.map((item) => (
                <tr key={item.id} className="break-inside-avoid border-b border-gray-200">
                  <td className="py-2 pr-3">{item.service}</td>
                  <td className="py-2 text-right">
                    <strong>{displayPrice(item.price)}</strong>
                    {item.unit ? <span className="block text-xs text-gray-600">{item.unit}</span> : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <table className="w-full border-collapse text-left text-sm">
            <tbody>
              {printableLines.map((line) => (
                <tr key={line.id} className="break-inside-avoid border-b border-gray-200">
                  <td className="py-2 pr-3">
                    {line.service}
                    {line.quantity !== 1 ? (
                      <span className="block text-xs text-gray-600">{line.quantity} x {displayPrice(line.price)}</span>
                    ) : null}
                  </td>
                  <td className="py-2 text-right font-semibold">{dollars(lineTotal(line))}</td>
                </tr>
              ))}
              <tr>
                <td className="py-3 text-base font-bold">Total</td>
                <td className="py-3 text-right text-base font-bold">{dollars(total)}</td>
              </tr>
            </tbody>
          </table>
        )}

        {mode === "sheet" && printableRows.length === 0 ? (
          <p className="text-sm text-gray-600">Pick your state and your prices will show here.</p>
        ) : null}
        {mode === "quote" && printableLines.length === 0 ? (
          <p className="text-sm text-gray-600">Add a service and it will show here.</p>
        ) : null}

        {mode === "quote" && quote.notes.trim() ? (
          <p className="mt-4 whitespace-pre-wrap break-words text-sm">{quote.notes.trim()}</p>
        ) : null}
        {footer.trim() ? <p className="mt-5 whitespace-pre-wrap break-words text-xs text-gray-600">{footer.trim()}</p> : null}
      </div>
    </div>
  );

  return (
    <section className="not-prose my-12 border-2 border-notary-gold bg-gray-50 p-4 sm:p-8">
      <div className="mb-6 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-notary-gold">Interactive Tool</p>
        <h2 className="mb-4 text-3xl font-bold text-notary-navy">Notary Price List and Quote Maker</h2>
        <p className="text-gray-700">
          Pick your state, change any price or service, then print it, save it as a PDF, or copy it as text. What you type
          stays on this device.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-2 gap-3" role="group" aria-label="What to make">
        {([["sheet", "Price list"], ["quote", "Customer quote"]] as [Mode, string][]).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={mode === key}
            onClick={() => { setMode(key); setCopyStatus(""); }}
            className={`border-2 px-4 py-3 font-semibold ${
              mode === key
                ? "border-notary-navy bg-notary-navy text-white"
                : "border-gray-300 bg-white text-notary-navy hover:border-notary-gold"
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="min-w-0 space-y-6">
          <label className="block">
            <span className="mb-1 block font-semibold text-notary-navy">Your state</span>
            <select value={state} onChange={(event) => changeState(event.target.value)} className={inputClass}>
              <option value="">Choose your state</option>
              {[...stateFees].sort((a, b) => a.name.localeCompare(b.name)).map((entry) => (
                <option key={entry.slug} value={entry.slug}>{entry.name}</option>
              ))}
            </select>
          </label>

          {stateName ? (
            <div className="border-l-4 border-notary-gold bg-white p-4 text-sm text-gray-700">
              <p className="mb-1 font-semibold text-notary-navy">{stateName} rules to know</p>
              <ul className="list-disc space-y-1 pl-5">
                {getStateNotes(state).map((note) => <li key={note}>{note}</li>)}
              </ul>
            </div>
          ) : null}

          <fieldset>
            <legend className="mb-3 font-semibold text-notary-navy">Your business</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              <TextField label="Business name" value={business.name} onChange={(name) => setBusiness({ ...business, name })} />
              <TextField label="Phone" type="tel" value={business.phone} onChange={(phone) => setBusiness({ ...business, phone })} />
              <TextField label="Email" type="email" value={business.email} onChange={(email) => setBusiness({ ...business, email })} />
              <TextField label="Website" value={business.website} onChange={(website) => setBusiness({ ...business, website })} />
              <div className="sm:col-span-2">
                <TextField label="Service area" placeholder="Example: Long Beach and nearby cities" value={business.area} onChange={(area) => setBusiness({ ...business, area })} />
              </div>
            </div>
          </fieldset>

          {mode === "sheet" ? (
            <fieldset>
              <legend className="mb-3 font-semibold text-notary-navy">Services and prices</legend>
              <div className="space-y-3">
                {rows.map((item) => (
                  <div key={item.id} className="border border-gray-200 bg-white p-3">
                    <div className="flex gap-2">
                      <input aria-label="Service" value={item.service} onChange={(event) => updateRow(item.id, { service: event.target.value })} className={inputClass} />
                      <button
                        type="button"
                        aria-label={`Remove ${item.service || "service"}`}
                        onClick={() => setRows((current) => current.filter((entry) => entry.id !== item.id))}
                        className="shrink-0 px-3 text-xl text-gray-600 hover:text-red-700"
                      >
                        &times;
                      </button>
                    </div>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      <input aria-label={`Price for ${item.service || "service"}`} placeholder="Price" value={item.price} onChange={(event) => updateRow(item.id, { price: event.target.value })} className={inputClass} />
                      <input aria-label={`Unit for ${item.service || "service"}`} placeholder="per trip" value={item.unit} onChange={(event) => updateRow(item.id, { unit: event.target.value })} className={inputClass} />
                    </div>
                    <CapWarning price={item.price} cap={item.cap} />
                  </div>
                ))}
              </div>
              <button
                type="button"
                onClick={() => setRows((current) => [...current, ...withIds([{ service: "", price: "", unit: "", kind: "custom" }])])}
                className="mt-3 border-2 border-notary-navy px-4 py-2 font-semibold text-notary-navy transition hover:bg-white"
              >
                Add a service
              </button>
              <p className="mt-2 text-sm text-gray-600">Services with no price are left off the list. Travel and extra fees are examples, so set your own.</p>
            </fieldset>
          ) : (
            <>
              <fieldset>
                <legend className="mb-3 font-semibold text-notary-navy">Quote details</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <TextField label="Customer name" value={quote.customer} onChange={(customer) => setQuote({ ...quote, customer })} />
                  </div>
                  <TextField label="Appointment date" type="date" value={quote.appointment} onChange={(appointment) => setQuote({ ...quote, appointment })} />
                  <TextField label="Quote good through" type="date" value={quote.validUntil} onChange={(validUntil) => setQuote({ ...quote, validUntil })} />
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-3 font-semibold text-notary-navy">What you&apos;re charging for</legend>
                {rows.some((item) => item.service.trim()) ? (
                  <div className="mb-4">
                    <p className="mb-2 text-sm text-gray-600">Tap to add from your price list:</p>
                    <div className="flex flex-wrap gap-2">
                      {rows.filter((item) => item.service.trim()).map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => addToQuote(item)}
                          className="border border-gray-300 bg-white px-3 py-2 text-left text-sm text-notary-navy transition hover:border-notary-gold"
                        >
                          + {item.service}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <p className="mb-4 text-sm text-gray-600">Pick your state above to add its fees with one tap.</p>
                )}
                <div className="space-y-3">
                  {lines.map((line) => (
                    <div key={line.id} className="border border-gray-200 bg-white p-3">
                      <div className="flex gap-2">
                        <input aria-label="Service" value={line.service} onChange={(event) => updateLine(line.id, { service: event.target.value })} className={inputClass} />
                        <button
                          type="button"
                          aria-label={`Remove ${line.service || "line"}`}
                          onClick={() => setLines((current) => current.filter((entry) => entry.id !== line.id))}
                          className="shrink-0 px-3 text-xl text-gray-600 hover:text-red-700"
                        >
                          &times;
                        </button>
                      </div>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <label className="text-sm text-gray-700">
                          How many
                          <input
                            type="number"
                            min="1"
                            step="any"
                            value={line.quantity || ""}
                            onChange={(event) => updateLine(line.id, { quantity: Math.max(0, Number(event.target.value) || 0) })}
                            className={inputClass}
                          />
                        </label>
                        <label className="text-sm text-gray-700">
                          Price each
                          <input inputMode="decimal" placeholder="$0.00" value={line.price} onChange={(event) => updateLine(line.id, { price: event.target.value })} className={inputClass} />
                        </label>
                      </div>
                      <CapWarning price={line.price} cap={capOnDate(line.cap)} />
                      {parsePrice(line.price) === null ? (
                        <p className="mt-1 text-sm text-gray-600">Enter a dollar amount, such as 35 or 0.76.</p>
                      ) : null}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setLines((current) => [...current, { id: nextId.current++, service: "", quantity: 1, price: "" }])}
                  className="mt-3 border-2 border-notary-navy px-4 py-2 font-semibold text-notary-navy transition hover:bg-white"
                >
                  Add another line
                </button>
              </fieldset>

              <label className="block">
                <span className="mb-1 block text-sm font-semibold text-notary-navy">Notes for the customer</span>
                <textarea
                  rows={3}
                  value={quote.notes}
                  placeholder="Example: Please have your unexpired photo ID ready."
                  onChange={(event) => setQuote({ ...quote, notes: event.target.value })}
                  className={inputClass}
                />
              </label>
            </>
          )}

          <label className="block">
            <span className="mb-1 block text-sm font-semibold text-notary-navy">Fine print</span>
            <textarea rows={3} value={footer} onChange={(event) => setFooter(event.target.value)} className={inputClass} />
            <span className="mt-1 block text-sm text-gray-600">Some states require exact &ldquo;not an attorney&rdquo; wording in notary ads. If yours does, paste it here.</span>
          </label>

          <div role="group" aria-label="Color">
            <p className="mb-2 text-sm font-semibold text-notary-navy">Color</p>
            <div className="flex gap-3">
              {ACCENTS.map((color) => (
                <button
                  key={color.value}
                  type="button"
                  aria-label={color.name}
                  aria-pressed={accent === color.value}
                  onClick={() => setAccent(color.value)}
                  className={`h-10 w-10 border-4 ${accent === color.value ? "border-notary-gold" : "border-white"}`}
                  style={{ backgroundColor: color.value }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <div className="lg:sticky lg:top-4">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-gray-600">Preview</p>
            <div className="border border-gray-300 shadow">{documentView}</div>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <button type="button" onClick={print} disabled={!hasContent} className="bg-notary-navy px-4 py-3 font-semibold text-white transition hover:bg-opacity-90 disabled:cursor-not-allowed disabled:opacity-50">
                Print or save as PDF
              </button>
              <button type="button" onClick={copyText} disabled={!hasContent} className="border-2 border-notary-navy bg-white px-4 py-3 font-semibold text-notary-navy transition hover:border-notary-gold disabled:cursor-not-allowed disabled:opacity-50">
                Copy as text
              </button>
            </div>
            <p aria-live="polite" className="mt-2 text-sm font-semibold text-green-800">{copyStatus}</p>
            {mode === "quote" && missingPrice ? (
              <p className="mt-2 text-sm text-red-700">Add a price to every line before you send this quote.</p>
            ) : null}
            <p className="mt-2 text-sm text-gray-600">
              Opened this from Facebook and Print does nothing? Open the page in Safari or Chrome instead.
            </p>
            <button type="button" onClick={startOver} className="mt-3 text-sm font-semibold text-gray-600 underline hover:text-red-700">
              Start over
            </button>
          </div>
        </div>
      </div>

      {/* Printing outputs only this copy, which sits outside the page layout. */}
      {ready
        ? createPortal(
            <div className="price-sheet-print">
              <style>{`
                .price-sheet-print { display: none; }
                @media print {
                  @page { margin: 0.6in; }
                  body { background: #fff !important; }
                  body > *:not(.price-sheet-print) { display: none !important; }
                  .price-sheet-print { display: block; }
                }
              `}</style>
              {documentView}
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}
