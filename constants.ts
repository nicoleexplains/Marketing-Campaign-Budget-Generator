
import { BudgetPhase } from './types';

export const TOTAL_BUDGET = 75000;
export const CONTINGENCY_PERCENTAGE = 0.10; // 10%

export const INITIAL_BUDGET_DATA: BudgetPhase[] = [
  {
    id: 'content_creation',
    name: 'Content Creation',
    items: [
      {
        id: 1,
        name: 'Freelance Copywriters',
        cost: 15000,
        notes: 'Contracts for 3 copywriters for blog posts, social media content, and email campaigns over 3 months.',
      },
      {
        id: 2,
        name: 'Graphic Designer',
        cost: 5000,
        notes: 'Freelance designer for ad creatives, social media graphics, and launch event materials.',
      },
       {
        id: 3,
        name: 'Video Production',
        cost: 5000,
        notes: 'Production of one short promotional video for social media and website.',
      },
    ],
  },
  {
    id: 'digital_ads',
    name: 'Digital Ads',
    items: [
      {
        id: 4,
        name: 'Ad Spend (Meta & Google)',
        cost: 30000,
        notes: 'Budget allocated for paid advertising campaigns on Facebook, Instagram, and Google Ads.',
      },
      {
        id: 5,
        name: 'Influencer Marketing',
        cost: 2500,
        notes: 'Collaboration with 5 micro-influencers in our niche to promote the product launch.',
      },
    ],
  },
  {
    id: 'launch_event',
    name: 'Launch Event',
    items: [
      {
        id: 6,
        name: 'Venue & Catering',
        cost: 20000,
        notes: 'Rental of event space and catering services for the official product launch party for 100 guests.',
      },
       {
        id: 7,
        name: 'A/V & Equipment Rental',
        cost: 1500,
        notes: 'Audio/visual equipment, lighting, and presentation gear for the event.',
      },
       {
        id: 8,
        name: 'Swag & Giveaways',
        cost: 1000,
        notes: 'Branded merchandise and prizes for event attendees.',
      },
    ],
  },
];
