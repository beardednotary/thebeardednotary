import { stateFees } from './stateFees';

// Rules behind the price sheet maker. State caps come from lib/stateFees.ts; this file adds the
// unit each cap is counted in and how each state treats travel fees.
// Travel rules: NNA "Notary Travel Fees Across the United States" (updated Oct 19, 2026).
// Texas units: Gov't Code 406.024. Nevada units and travel: NRS 240.100. Checked Dec 25, 2026.

export type RowKind = 'state-fee' | 'travel' | 'extra' | 'custom';

export type PriceRow = {
  service: string;
  price: string;
  unit: string;
  kind: RowKind;
  // Highest amount the state allows for this row, when there is one.
  cap?: number;
};

type TravelRule =
  | { type: 'mileage'; label: string; price: string; note: string }
  | { type: 'actual-cost'; note: string }
  | { type: 'hourly'; note: string }
  | { type: 'open'; note?: string };

const TELL_SIGNER =
  'You must tell the signer that the travel fee is separate from the notary fee and not required by law.';

const travelRules: Record<string, TravelRule> = {
  arizona: { type: 'mileage', label: 'state mileage rate', price: 'State rate', note: "Arizona ties travel fees to the state's mileage rate." },
  connecticut: { type: 'mileage', label: 'IRS mileage rate', price: 'IRS rate', note: 'Connecticut ties travel fees to the IRS mileage rate.' },
  indiana: { type: 'mileage', label: 'federal (GSA) travel rate', price: 'GSA rate', note: 'Indiana caps travel fees at the federal rate set by the GSA.' },
  maryland: { type: 'mileage', label: 'IRS mileage rate, plus up to $5 per trip', price: 'IRS rate + $5', note: 'Maryland allows the IRS business mileage rate plus up to $5.' },
  montana: { type: 'mileage', label: 'IRS mileage rate', price: 'IRS rate', note: 'Montana ties travel fees to the IRS mileage rate. Tell the customer in advance and keep the fee separate.' },
  'north-carolina': { type: 'mileage', label: 'IRS mileage rate', price: 'IRS rate', note: 'North Carolina ties travel fees to the federal mileage rate. The customer must agree in writing before you travel, including the estimated miles, the per-mile fee, and the date.' },
  utah: { type: 'mileage', label: 'federal mileage rate', price: 'Federal rate', note: 'Utah caps travel fees at the approved federal mileage rate. Tell the signer in advance that the fee is not set or required by law.' },
  wyoming: { type: 'mileage', label: 'IRS mileage rate', price: 'IRS rate', note: 'Wyoming ties travel fees to the IRS mileage rate. Tell the customer in advance and keep the fee separate.' },
  'district-of-columbia': { type: 'actual-cost', note: 'D.C. limits travel charges to your actual travel expenses, itemized in writing apart from the notary fee.' },
  idaho: { type: 'actual-cost', note: 'Idaho limits travel charges to your actual and reasonable travel expense.' },
  virginia: { type: 'actual-cost', note: 'Virginia limits travel charges to your actual and reasonable travel expense.' },
  nevada: { type: 'hourly', note: 'Nevada caps travel at $15 an hour from 6 a.m. to 7 p.m. and $30 an hour from 7 p.m. to 6 a.m., with a 2-hour minimum allowed. The customer must agree to the rate in advance. Nevada also limits notaries to the fees its law authorizes, so be careful about adding extras.' },
  nebraska: { type: 'open', note: 'Nebraska sets a mileage rate only for serving notices of protest.' },
  'new-hampshire': { type: 'open', note: 'New Hampshire sets a mileage limit (20 cents a mile) for travel to swear deposition witnesses.' },
  california: { type: 'open', note: "Keep the travel fee on its own line. California says not to fold it into the notary fee." },
  minnesota: { type: 'open', note: 'Minnesota has said notaries who charge travel fees may need a real estate closing license. Check before you publish one.' },
  pennsylvania: { type: 'open', note: 'Pennsylvania wants the travel fee disclosed in advance and listed separately in your journal.' },
  georgia: { type: 'open', note: 'Tell the signer about the travel fee in advance and bill it separately.' },
  mississippi: { type: 'open', note: TELL_SIGNER },
  missouri: { type: 'open', note: TELL_SIGNER },
  'new-mexico': { type: 'open', note: TELL_SIGNER },
  'north-dakota': { type: 'open', note: TELL_SIGNER },
  oregon: { type: 'open', note: TELL_SIGNER },
  'south-carolina': { type: 'open', note: TELL_SIGNER },
  washington: { type: 'open', note: TELL_SIGNER },
};

// States where travel for an ordinary appointment is limited, for the table on the page.
export const limitedTravelStates = Object.entries(travelRules)
  .filter(([, rule]) => rule.type !== 'open')
  .map(([slug, rule]) => ({
    slug,
    name: stateFees.find((state) => state.slug === slug)?.name ?? slug,
    note: rule.note ?? '',
  }))
  .sort((a, b) => a.name.localeCompare(b.name));

const CA_INCREASE = new Date(2027, 0, 1);

function capAmount(raw: string): number | undefined {
  const value = Number(raw.replace(/[^0-9.]/g, ''));
  return raw.startsWith('$') && value > 0 ? value : undefined;
}

export function formatPrice(value: number) {
  return Number.isInteger(value) ? `$${value}` : `$${value.toFixed(2)}`;
}

// "$1,250.50" or "35" -> number. Anything else ("IRS rate", "From $40") -> null.
export function parsePrice(value: string): number | null {
  const clean = value.trim().replace(/^\$/, '').replace(/,/g, '');
  return /^\d+(\.\d{1,2})?$/.test(clean) ? Number(clean) : null;
}

function feeRow(service: string, unit: string, cap: number | undefined): PriceRow {
  return { service, unit, price: cap === undefined ? '' : formatPrice(cap), kind: 'state-fee', cap };
}

function stateFeeRows(slug: string, on: Date): PriceRow[] {
  const entry = stateFees.find((state) => state.slug === slug);
  const californiaCap = on >= CA_INCREASE ? 20 : 15;
  const ack = slug === 'california' ? californiaCap : capAmount(entry?.acknowledgmentFee ?? '');
  const jurat = slug === 'california' ? californiaCap : capAmount(entry?.juratFee ?? '');

  switch (slug) {
    case 'texas':
      return [
        feeRow('Acknowledgment', 'first signature', ack),
        feeRow('Acknowledgment, each additional signature', 'per signature', 1),
        feeRow('Jurat (sworn statement)', 'per oath', jurat),
      ];
    case 'nevada':
      return [
        feeRow('Acknowledgment', 'first signature of each signer', ack),
        feeRow('Acknowledgment, each additional signature', 'per signature', 7.5),
        feeRow('Jurat (sworn statement)', 'per signature', jurat),
      ];
    case 'pennsylvania':
      return [
        feeRow('Acknowledgment', 'first name', ack),
        feeRow('Acknowledgment, each additional name', 'per name', 2),
        feeRow('Jurat (sworn statement)', 'per jurat', jurat),
      ];
    default: {
      const ackUnit: Record<string, string> = { hawaii: 'per signer', 'new-york': 'per person', 'rhode-island': 'per document' };
      const juratUnit: Record<string, string> = { hawaii: 'per certificate', 'new-york': 'per person', 'rhode-island': 'per document', mississippi: 'per person' };
      return [
        feeRow('Acknowledgment', ackUnit[slug] ?? 'per signature', ack),
        feeRow('Jurat (sworn statement)', juratUnit[slug] ?? 'per signature', jurat),
      ];
    }
  }
}

function row(kind: RowKind, service: string, price: string, unit: string, cap?: number): PriceRow {
  return { kind, service, price, unit, cap };
}

export function buildStateRows(slug: string, on: Date): PriceRow[] {
  const travel: TravelRule = travelRules[slug] ?? { type: 'open' };
  const loanSigning = row('extra', 'Loan signing', '$125', 'per appointment');

  switch (travel.type) {
    case 'mileage':
      return [...stateFeeRows(slug, on), row('travel', `Travel (${travel.label})`, travel.price, 'per mile'), loanSigning];
    case 'actual-cost':
      return [...stateFeeRows(slug, on), row('travel', 'Travel', 'Actual cost', 'per trip'), loanSigning];
    case 'hourly':
      return [
        ...stateFeeRows(slug, on),
        row('travel', 'Travel, 6 a.m. to 7 p.m.', '$15', 'per hour', 15),
        row('travel', 'Travel, 7 p.m. to 6 a.m.', '$30', 'per hour', 30),
      ];
    default:
      return [
        ...stateFeeRows(slug, on),
        row('travel', 'Travel, up to 10 miles', '$35', 'per trip'),
        row('travel', 'Travel, 11 to 20 miles', '$50', 'per trip'),
        row('extra', 'Evening, weekend, or holiday', '$25', 'added to travel'),
        row('extra', 'Hospital, care facility, or jail visit', '$50', 'added to travel'),
        loanSigning,
      ];
  }
}

export function getStateNotes(slug: string): string[] {
  const entry = stateFees.find((state) => state.slug === slug);
  if (!entry) {
    return [];
  }
  const notes: string[] = [];
  if (entry.acknowledgmentFee === 'No max') {
    notes.push(`${entry.name} sets no maximum notary fee, so enter your own. Tell the signer the price before you start.`);
  } else {
    notes.push(`The notary fees are filled in at the ${entry.name} maximum. You can charge less, but not more.`);
  }
  if (slug === 'california') {
    notes.push('The California maximum is $15 through December 31, 2026 and $20 from January 1, 2027.');
  }
  const travel = travelRules[slug];
  if (travel?.note) {
    notes.push(travel.note);
  }
  return notes;
}
