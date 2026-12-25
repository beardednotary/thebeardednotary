"use client";

import { useEffect, useState } from "react";
import { listingSites, type ListingAudience } from "../lib/listingSites";

const STORAGE_KEY = "listing-directory-done-v1";

const audienceLabels: Record<ListingAudience, string> = {
  public: "Local customers",
  signing: "Signing and title companies",
  referrals: "Referral partners",
};

type CostFilter = "all" | "free" | "paid";
type AudienceFilter = "all" | ListingAudience;

export default function ListingDirectory() {
  const [cost, setCost] = useState<CostFilter>("all");
  const [audience, setAudience] = useState<AudienceFilter>("all");
  const [noScreening, setNoScreening] = useState(false);
  const [notaryOnly, setNotaryOnly] = useState(false);
  const [done, setDone] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]");
      if (Array.isArray(saved)) {
        setDone(saved.filter((slug) => listingSites.some((site) => site.slug === slug)));
      }
    } catch {
      // Nothing saved, or storage is unavailable.
    }
  }, []);

  function toggleDone(slug: string) {
    const next = done.includes(slug) ? done.filter((item) => item !== slug) : [...done, slug];
    setDone(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Storage unavailable; the check still shows for this visit.
    }
  }

  function clearFilters() {
    setCost("all");
    setAudience("all");
    setNoScreening(false);
    setNotaryOnly(false);
  }

  const visible = listingSites.filter(
    (site) =>
      (cost === "all" || (cost === "paid" ? site.cost === "paid" : site.cost !== "paid")) &&
      (audience === "all" || site.audience.includes(audience)) &&
      (!noScreening || !site.needsScreening) &&
      (!notaryOnly || site.notarySpecific),
  );

  const selectClass = "w-full border border-gray-300 bg-white px-3 py-2 text-gray-900";

  return (
    <section className="not-prose my-8" aria-label="Listing directory">
      <div className="border-2 border-notary-gold bg-gray-50 p-4 sm:p-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1 block font-semibold text-notary-navy">Cost</span>
            <select value={cost} onChange={(event) => setCost(event.target.value as CostFilter)} className={selectClass}>
              <option value="all">Any cost</option>
              <option value="free">Has a free listing</option>
              <option value="paid">Paid only</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block font-semibold text-notary-navy">Who you want to reach</span>
            <select value={audience} onChange={(event) => setAudience(event.target.value as AudienceFilter)} className={selectClass}>
              <option value="all">Anyone</option>
              {(Object.keys(audienceLabels) as ListingAudience[]).map((key) => (
                <option key={key} value={key}>{audienceLabels[key]}</option>
              ))}
            </select>
          </label>
          <label className="flex items-center gap-3 text-gray-800">
            <input type="checkbox" checked={noScreening} onChange={(event) => setNoScreening(event.target.checked)} className="h-5 w-5" />
            No background check needed
          </label>
          <label className="flex items-center gap-3 text-gray-800">
            <input type="checkbox" checked={notaryOnly} onChange={(event) => setNotaryOnly(event.target.checked)} className="h-5 w-5" />
            Made for notaries
          </label>
        </div>
        <p aria-live="polite" className="mt-4 text-sm text-gray-700">
          Showing {visible.length} of {listingSites.length} places
          {done.length > 0 ? `. You're listed on ${done.length}.` : "."}
        </p>
      </div>

      {visible.length === 0 ? (
        <div className="mt-6 bg-gray-50 p-6 text-gray-700">
          <p>No places match all of those filters.</p>
          <button type="button" onClick={clearFilters} className="mt-3 border-2 border-notary-navy px-4 py-2 font-semibold text-notary-navy">
            Clear filters
          </button>
        </div>
      ) : null}

      <ul className="mt-6 space-y-5">
        {visible.map((site) => {
          const isDone = done.includes(site.slug);
          return (
            <li key={site.slug} className={`border-2 p-5 ${isDone ? "border-green-700 bg-green-50" : "border-gray-200 bg-white"}`}>
              <div className="flex flex-wrap items-start justify-between gap-3">
                <h3 className="text-2xl font-bold text-notary-navy">{site.name}</h3>
                {site.startHere ? <span className="bg-notary-navy px-3 py-1 text-sm font-semibold text-white">Start here</span> : null}
              </div>
              <p className="mt-2 text-gray-800">{site.bestFor}</p>
              <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-3">
                <div>
                  <dt className="font-semibold text-notary-navy">Cost</dt>
                  <dd className="text-gray-700">{site.price}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-notary-navy">Who sees it</dt>
                  <dd className="text-gray-700">{site.audience.map((key) => audienceLabels[key]).join(", ")}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-notary-navy">Screening</dt>
                  <dd className="text-gray-700">{site.screening}</dd>
                </div>
              </dl>
              <p className="mt-4 text-gray-700"><strong>Good to know:</strong> {site.goodToKnow}</p>
              {site.tips ? (
                <details className="mt-3">
                  <summary className="cursor-pointer font-semibold text-notary-navy">Setup tips</summary>
                  <ul className="mt-2 list-disc space-y-1 pl-6 text-gray-700">
                    {site.tips.map((tip) => <li key={tip}>{tip}</li>)}
                  </ul>
                </details>
              ) : null}
              <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={site.url} target="_blank" rel="noopener noreferrer" className="border-2 border-notary-navy px-4 py-2 font-semibold text-notary-navy transition hover:bg-notary-navy hover:text-white">
                  {site.linkLabel}
                  <span className="sr-only"> for {site.name}, opens in a new tab</span>
                </a>
                <label className="flex items-center gap-2 text-gray-800">
                  <input type="checkbox" checked={isDone} onChange={() => toggleDone(site.slug)} className="h-5 w-5" />
                  I&apos;m listed here
                </label>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
