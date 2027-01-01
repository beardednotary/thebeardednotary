export type StateFeeEntry = {
  name: string;
  slug: string;
  acknowledgmentFee: string;
  juratFee: string;
  feeNotes: string;
};

// Maximum fee per notarial act (acknowledgment/jurat), as published on the pricing guide.
// Single source of truth: both the national pricing guide and the per-state pages read from here.
export const stateFees: StateFeeEntry[] = [
  { name: 'Alabama', slug: 'alabama', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Alaska', slug: 'alaska', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Arizona', slug: 'arizona', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Arkansas', slug: 'arkansas', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'California', slug: 'california', acknowledgmentFee: '$20', juratFee: '$20', feeNotes: 'Raised from $15 on 1/1/2027' },
  { name: 'Colorado', slug: 'colorado', acknowledgmentFee: '$15', juratFee: '$15', feeNotes: 'Electronic: $25' },
  { name: 'Connecticut', slug: 'connecticut', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Raised from $5 on 7/1/2026' },
  { name: 'Delaware', slug: 'delaware', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'District of Columbia', slug: 'district-of-columbia', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Remote $25; travel at actual cost' },
  { name: 'Florida', slug: 'florida', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Online: $25' },
  { name: 'Georgia', slug: 'georgia', acknowledgmentFee: '$2', juratFee: '$2', feeNotes: 'Lowest fees, rely on travel' },
  { name: 'Hawaii', slug: 'hawaii', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Standard rate' },
  { name: 'Idaho', slug: 'idaho', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Illinois', slug: 'illinois', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Electronic: $25' },
  { name: 'Indiana', slug: 'indiana', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Iowa', slug: 'iowa', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Kansas', slug: 'kansas', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Kentucky', slug: 'kentucky', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Louisiana', slug: 'louisiana', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Maine', slug: 'maine', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Maryland', slug: 'maryland', acknowledgmentFee: '$8', juratFee: '$8', feeNotes: 'Remote: $30' },
  { name: 'Massachusetts', slug: 'massachusetts', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Michigan', slug: 'michigan', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Minnesota', slug: 'minnesota', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Mississippi', slug: 'mississippi', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Missouri', slug: 'missouri', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Can charge travel' },
  { name: 'Montana', slug: 'montana', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Nebraska', slug: 'nebraska', acknowledgmentFee: '$5', juratFee: '$2', feeNotes: 'Low fee state' },
  { name: 'Nevada', slug: 'nevada', acknowledgmentFee: '$15', juratFee: '$15', feeNotes: 'High fee state' },
  { name: 'New Hampshire', slug: 'new-hampshire', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'New Jersey', slug: 'new-jersey', acknowledgmentFee: '$2.50', juratFee: '$2.50', feeNotes: 'Very low' },
  { name: 'New Mexico', slug: 'new-mexico', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'New York', slug: 'new-york', acknowledgmentFee: '$2', juratFee: '$2', feeNotes: 'Lowest fees' },
  { name: 'North Carolina', slug: 'north-carolina', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Electronic $15, remote $25' },
  { name: 'North Dakota', slug: 'north-dakota', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Ohio', slug: 'ohio', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Online: $30' },
  { name: 'Oklahoma', slug: 'oklahoma', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Oregon', slug: 'oregon', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Pennsylvania', slug: 'pennsylvania', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Travel fees common' },
  { name: 'Rhode Island', slug: 'rhode-island', acknowledgmentFee: '$25', juratFee: '$25', feeNotes: 'Per document, since 2022' },
  { name: 'South Carolina', slug: 'south-carolina', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'South Dakota', slug: 'south-dakota', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Tennessee', slug: 'tennessee', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market-based' },
  { name: 'Texas', slug: 'texas', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Can charge travel' },
  { name: 'Utah', slug: 'utah', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Vermont', slug: 'vermont', acknowledgmentFee: 'No max', juratFee: 'No max', feeNotes: 'Market rate' },
  { name: 'Virginia', slug: 'virginia', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Electronic: $25' },
  { name: 'Washington', slug: 'washington', acknowledgmentFee: '$15', juratFee: '$15', feeNotes: 'High fee state' },
  { name: 'West Virginia', slug: 'west-virginia', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
  { name: 'Wisconsin', slug: 'wisconsin', acknowledgmentFee: '$5', juratFee: '$5', feeNotes: 'Low fee state' },
  { name: 'Wyoming', slug: 'wyoming', acknowledgmentFee: '$10', juratFee: '$10', feeNotes: 'Standard rate' },
];

export function getStateFee(slug: string): StateFeeEntry | undefined {
  return stateFees.find((state) => state.slug === slug);
}
