// Fictional documents. The two firms happen to use the same local ID.
export const documents = [
  {
    firm: 'cedar', id: '104', filename: 'INV-104.pdf',
    pages: [
      'Design fee ₹24,000. Payment due within 30 days.',
      'Advance received ₹5,600. Balance due ₹18,400.',
    ],
  },
  {
    firm: 'maple', id: '104', filename: 'INV-104.pdf',
    pages: ['Hosting fee ₹7,250. Balance due ₹7,250.'],
  },
];

export const readers = new Map([
  ['cedar', { firm: 'cedar', grants: ['104'] }],
  ['maple', { firm: 'maple', grants: ['104'] }],
  ['reviewer', { firm: 'cedar', grants: [] }],
]);
