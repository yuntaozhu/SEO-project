import { Preset } from './types';

export const PRESETS: Preset[] = [
  {
    id: 'van-basement-bilingual',
    name: 'Vancouver Basement Renovation (Bilingual)',
    cityName: 'Vancouver',
    businessName: 'Apex Vancouver Renovations',
    niche: 'Basement Renovation',
    language: '中英双语 (Bilingual)',
    blogs: [
      {
        title: 'Vancouver Basement Suite Legal Requirements & Permits',
        primaryKeyword: 'basement suite Vancouver',
        secondaryKeywords: 'renovation permit, suite code compliance, secondary suite layout'
      },
      {
        title: 'How a Secondary Suite Boosts Your Vancouver Home Value',
        primaryKeyword: 'basement renovation investment',
        secondaryKeywords: 'rental income, home valuation GTA, tenant ready'
      }
    ]
  },
  {
    id: 'tor-insulation-english',
    name: 'Toronto Attic & Home Insulation (English)',
    cityName: 'Toronto',
    businessName: 'GTA Thermal Shields',
    niche: 'Attic Insulation & Home Comfort',
    language: 'English',
    blogs: [
      {
        title: 'Preparing Your Toronto Home for Winter: Attic Insulation Guide',
        primaryKeyword: 'attic insulation Toronto',
        secondaryKeywords: 'energy rebate, heat loss GTA, R-value standard, cold draft prevention'
      }
    ]
  },
  {
    id: 'cal-decks-chinese',
    name: 'Calgary Deck & Patio Construction (Traditional Chinese)',
    cityName: 'Calgary',
    businessName: 'YYC TimberCraft',
    niche: 'Custom Outdoor Living & Decks',
    language: 'Traditional Chinese',
    blogs: [
      {
        title: 'Calgary Climate-Resistant Composite Decking Guide',
        primaryKeyword: 'Calgary deck construction',
        secondaryKeywords: 'composite decking YYC, winter snow load, pressure treated wood, low maintenance outdoor'
      }
    ]
  }
];
