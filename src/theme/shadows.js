// Custom shadow presets for premium look
export const shadows = [
  'none',
  '0px 1px 3px rgba(0,0,0,0.05)',
  '0px 2px 6px rgba(0,0,0,0.05)',
  '0px 4px 12px rgba(0,0,0,0.05)',
  '0px 8px 24px rgba(0,0,0,0.05)',
  '0px 12px 32px rgba(0,0,0,0.06)',
  '0px 16px 40px rgba(0,0,0,0.08)',
  // Fill the remaining array indices (up to index 24) to satisfy MUI requirements
  ...Array(18).fill('0px 4px 12px rgba(0,0,0,0.05)')
];
