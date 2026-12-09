"use client";

import Link from "next/link";
import { useState } from "react";

type PresetKey = "refi" | "purchase" | "gnw";

type OfferInputs = {
  fee: number;
  roundTripMiles: number;
  driveMinutes: number;
  apptMinutes: number;
  prepMinutes: number;
  pages: number;
  scanBackMinutes: number;
  dropOffMinutes: number;
};

// Example defaults only — every field is editable. Not income claims.
const presets: Record<PresetKey, { label: string; note: string; values: OfferInputs }> = {
  refi: {
    label: "Refinance loan signing",
    note: "Typical package with printing, scan-backs, and a FedEx drop.",
    values: {
      fee: 100,
      roundTripMiles: 30,
      driveMinutes: 50,
      apptMinutes: 45,
      prepMinutes: 20,
      pages: 150,
      scanBackMinutes: 15,
      dropOffMinutes: 15,
    },
  },
  purchase: {
    label: "Buyer / purchase signing",
    note: "Bigger package, longer appointment.",
    values: {
      fee: 150,
      roundTripMiles: 30,
      driveMinutes: 50,
      apptMinutes: 60,
      prepMinutes: 25,
      pages: 200,
      scanBackMinutes: 15,
      dropOffMinutes: 15,
    },
  },
  gnw: {
    label: "General mobile notarization",
    note: "One or two documents, no printing or shipping.",
    values: {
      fee: 60,
      roundTripMiles: 20,
      driveMinutes: 40,
      apptMinutes: 15,
      prepMinutes: 5,
      pages: 0,
      scanBackMinutes: 0,
      dropOffMinutes: 0,
    },
  },
};

function formatMoney(value: number, digits = 0) {
  return value.toLocaleString(undefined, {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  });
}

function NumberField({
  label,
  value,
  onChange,
  step = 1,
  hint,
}: {
  label: string;
  value: number;
  onChange: (value: number) => void;
  step?: number;
  hint?: string;
}) {
  return (
    <label className="block">
      <span className="mb-2 block font-semibold text-notary-navy">{label}</span>
      <input
        type="number"
        min="0"
        step={step}
        value={value}
        onChange={(event) => onChange(Math.max(0, Number(event.target.value) || 0))}
        className="w-full border border-gray-300 bg-white px-4 py-3"
      />
      {hint ? <p className="mt-1 text-sm text-gray-600">{hint}</p> : null}
    </label>
  );
}

export default function SigningOfferCalculator() {
  const [preset, setPreset] = useState<PresetKey>("refi");
  const [inputs, setInputs] = useState<OfferInputs>(presets.refi.values);
  const [costPerMile, setCostPerMile] = useState(0.76);
  const [costPerPage, setCostPerPage] = useState(0.035);
  const [targetHourly, setTargetHourly] = useState(50);

  function set<K extends keyof OfferInputs>(key: K) {
    return (value: number) => setInputs((current) => ({ ...current, [key]: value }));
  }

  function applyPreset(key: PresetKey) {
    setPreset(key);
    setInputs(presets[key].values);
  }

  const mileageCost = inputs.roundTripMiles * costPerMile;
  const printingCost = inputs.pages * costPerPage;
  const totalCosts = mileageCost + printingCost;
  const netPay = inputs.fee - totalCosts;
  const totalMinutes =
    inputs.driveMinutes + inputs.apptMinutes + inputs.prepMinutes + inputs.scanBackMinutes + inputs.dropOffMinutes;
  const hours = totalMinutes / 60;
  const effectiveHourly = hours > 0 ? netPay / hours : 0;
  const feeToHitTarget = Math.ceil((targetHourly * hours + totalCosts) / 5) * 5;

  let verdict: { label: string; tone: string; detail: string };
  if (hours === 0) {
    verdict = { label: "Add your time", tone: "text-gray-700", detail: "Enter drive and appointment time to see your hourly rate." };
  } else if (effectiveHourly >= targetHourly) {
    verdict = {
      label: "Worth taking",
      tone: "text-green-700",
      detail: `This offer clears your ${formatMoney(targetHourly)}/hour target after costs.`,
    };
  } else if (effectiveHourly >= targetHourly * 0.8) {
    verdict = {
      label: "Counter it",
      tone: "text-yellow-700",
      detail: `Close, but under your target. A counter at ${formatMoney(feeToHitTarget)} gets you there.`,
    };
  } else {
    verdict = {
      label: "Counter or decline",
      tone: "text-red-700",
      detail: `Well under your target. You'd need about ${formatMoney(feeToHitTarget)} to make this worth your time.`,
    };
  }

  return (
    <section className="my-12 border-2 border-notary-gold bg-gray-50 p-8">
      <div className="mb-6 max-w-3xl">
        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-notary-gold">Interactive Tool</p>
        <h2 className="mb-4 text-3xl font-bold text-notary-navy">Signing Offer Calculator</h2>
        <p className="text-gray-700">
          Enter the offer and what the job really involves. The calculator subtracts your driving and printing costs,
          adds up every minute the job takes, and tells you what the signing actually pays per hour. Pick an example to
          start, then change any number to match your offer.
        </p>
      </div>

      <div className="mb-6 grid gap-3 md:grid-cols-3">
        {(Object.keys(presets) as PresetKey[]).map((key) => (
          <button
            key={key}
            type="button"
            onClick={() => applyPreset(key)}
            className={`border px-4 py-3 text-left transition ${
              preset === key
                ? "border-notary-gold bg-white text-notary-navy"
                : "border-gray-200 bg-white text-gray-700 hover:border-notary-gold"
            }`}
          >
            <p className="font-semibold">{presets[key].label}</p>
            <p className="mt-1 text-sm text-gray-500">{presets[key].note}</p>
          </button>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <NumberField label="Offered fee ($)" value={inputs.fee} onChange={set("fee")} step={5} />
            <NumberField label="Round-trip miles" value={inputs.roundTripMiles} onChange={set("roundTripMiles")} />
            <NumberField label="Round-trip drive time (min)" value={inputs.driveMinutes} onChange={set("driveMinutes")} step={5} />
            <NumberField label="Appointment time (min)" value={inputs.apptMinutes} onChange={set("apptMinutes")} step={5} />
            <NumberField
              label="Printing and prep (min)"
              value={inputs.prepMinutes}
              onChange={set("prepMinutes")}
              step={5}
              hint="Printing, checking the package, confirming with the signer."
            />
            <NumberField label="Pages to print" value={inputs.pages} onChange={set("pages")} step={10} />
            <NumberField
              label="Scan-backs (min)"
              value={inputs.scanBackMinutes}
              onChange={set("scanBackMinutes")}
              step={5}
              hint="0 if the offer has no scan-backs."
            />
            <NumberField
              label="Shipping drop-off (min)"
              value={inputs.dropOffMinutes}
              onChange={set("dropOffMinutes")}
              step={5}
              hint="FedEx/UPS drop, if the documents ship."
            />
          </div>

          <details className="border border-gray-200 bg-white p-4">
            <summary className="cursor-pointer font-semibold text-notary-navy">Your cost settings</summary>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <NumberField
                label="Vehicle cost per mile ($)"
                value={costPerMile}
                onChange={setCostPerMile}
                step={0.01}
                hint="Gas plus wear and depreciation. The IRS standard mileage rate (76¢ for Jul–Dec 2026) is a fair stand-in."
              />
              <NumberField
                label="Print cost per page ($)"
                value={costPerPage}
                onChange={setCostPerPage}
                step={0.005}
                hint="Laser toner + paper is about 3–4¢. Inkjet runs 8¢ or more."
              />
              <NumberField
                label="Your target hourly ($)"
                value={targetHourly}
                onChange={setTargetHourly}
                step={5}
                hint="What your time is worth to you, before taxes."
              />
            </div>
          </details>
        </div>

        <div className="border-2 border-notary-navy bg-white p-6">
          <p className="mb-2 text-sm font-semibold uppercase tracking-[0.2em] text-notary-gold">What this offer really pays</p>
          <p className="mb-1 text-4xl font-bold text-notary-navy">
            {formatMoney(effectiveHourly)}
            <span className="text-lg font-semibold text-gray-600">/hour</span>
          </p>
          <p className={`mb-4 text-xl font-bold ${verdict.tone}`}>{verdict.label}</p>
          <p className="mb-5 text-sm text-gray-700">{verdict.detail}</p>

          <div className="space-y-2 border-t border-gray-200 pt-4 text-gray-700">
            <p className="flex justify-between"><span>Offered fee</span><span>{formatMoney(inputs.fee)}</span></p>
            <p className="flex justify-between"><span>Driving cost</span><span>−{formatMoney(mileageCost, 2)}</span></p>
            <p className="flex justify-between"><span>Printing cost</span><span>−{formatMoney(printingCost, 2)}</span></p>
            <p className="flex justify-between font-semibold text-notary-navy"><span>Net pay</span><span>{formatMoney(netPay, 2)}</span></p>
            <p className="flex justify-between"><span>Total time</span><span>{Math.floor(totalMinutes / 60)}h {totalMinutes % 60}m</span></p>
          </div>

          <div className="mt-5 border-t border-gray-200 pt-5">
            <p className="font-semibold text-notary-navy">Fee to hit your target</p>
            <p className="mt-1 text-2xl font-bold text-notary-gold">{formatMoney(feeToHitTarget)}</p>
            <p className="mt-2 text-sm text-gray-700">
              Use this as your counter-offer. Rounded up to the nearest $5.
            </p>
          </div>

          {costPerPage > 0.05 && inputs.pages > 0 ? (
            <p className="mt-5 border-t border-gray-200 pt-5 text-sm text-gray-700">
              Printing is eating {formatMoney(printingCost, 2)} of this job. A laser printer cuts that by more than half —
              see the{" "}
              <Link href="/best-printers-for-notaries" className="text-notary-gold hover:underline">
                best printers for signing agents
              </Link>
              .
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
