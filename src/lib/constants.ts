export const ORGANIZATION_ID = '11111111-0000-0000-0000-000000000000'

export const OUTLET_IDS = {
  ROOFTOP_BAR: '33333333-0000-0000-0000-000000000001',
  ALL_DAY_CAFE: '33333333-0000-0000-0000-000000000002',
  BANQUET_KITCHEN: '55555555-5555-5555-5555-555555555555',
} as const

export const DEFAULT_OUTLET_ID = OUTLET_IDS.ROOFTOP_BAR

export const MODIFIER_PRESETS = [
  { key: 'extra_sauce', label: 'Extra Sauce' },
  { key: 'no_cheese', label: 'No Cheese' },
  { key: 'spicy', label: 'Spicy' },
] as const
