export type HomepageOptionId = 'option1' | 'option2' | 'option3' | 'option4';

export interface HomepageOptionMeta {
  id: HomepageOptionId;
  number: string;
  label: string;
  shortLabel: string;
  title: string;
  fileStem: string;
  subtitle: string;
}

export const HOMEPAGE_OPTIONS: HomepageOptionMeta[] = [
  {
    id: 'option1',
    number: '01',
    label: 'Option 1',
    shortLabel: 'Opt 1',
    title: 'Wonder Editorial',
    fileStem: 'gaia-option-1-wonder',
    subtitle: 'Full-bleed coastal editorial with scroll-morphing wordmark and story gallery',
  },
  {
    id: 'option2',
    number: '02',
    label: 'Option 2',
    shortLabel: 'Opt 2',
    title: 'Charles & Keith Grid',
    fileStem: 'gaia-option-2-charles-keith',
    subtitle: 'Minimalist split-hero storefront with geometric sans hierarchy',
  },
  {
    id: 'option3',
    number: '03',
    label: 'Option 3',
    shortLabel: 'Opt 3',
    title: 'Paul Fredrick Maison',
    fileStem: 'gaia-option-3-paul-fredrick',
    subtitle: 'Classic heritage house layout with dark serif showcase and lookbook rhythm',
  },
  {
    id: 'option4',
    number: '04',
    label: 'Option 4',
    shortLabel: 'Opt 4',
    title: 'Jashanmal Gallery',
    fileStem: 'gaia-option-4-jashanmal',
    subtitle: 'Structured department gallery with search-led navigation and product rails',
  },
];

export function isHomepageOptionId(value: string | null): value is HomepageOptionId {
  return value === 'option1' || value === 'option2' || value === 'option3' || value === 'option4';
}
