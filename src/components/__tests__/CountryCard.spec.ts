import { describe, it, expect } from 'vitest';
import { mount } from '@vue/test-utils';
import CountryCard from '../CountryCard.vue';
import type { Country } from '../../types/country';

const mockCountry: Country = {
  name: {
    common: 'Germany',
    official: 'Federal Republic of Germany',
  },
  cca2: 'DE',
  cca3: 'DEU',
  status: 'officially-assigned',
  unMember: true,
  capital: ['Berlin'],
  altSpellings: ['DE'],
  region: 'Europe',
  subregion: 'Western Europe',
  languages: {
    deu: 'German',
  },
  translations: {},
  latlng: [51, 9],
  landlocked: false,
  area: 357114,
  flag: '🇩🇪',
  maps: {
    googleMaps: '',
    openStreetMaps: '',
  },
  population: 83240525,
  car: {
    signs: ['D'],
    side: 'right',
  },
  timezones: ['UTC+01:00'],
  continents: ['Europe'],
  flags: {
    png: 'https://flagcdn.com/w320/de.png',
    svg: 'https://flagcdn.com/de.svg',
  },
  coatOfArms: {},
  startOfWeek: 'monday',
  capitalInfo: {},
};

describe('CountryCard', () => {
  it('renders country name', () => {
    const wrapper = mount(CountryCard, {
      props: {
        country: mockCountry,
      },
      global: {
        stubs: {
          RouterLink: {
            template: '<a><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain('Germany');
  });

  it('renders population formatted', () => {
    const wrapper = mount(CountryCard, {
      props: {
        country: mockCountry,
      },
      global: {
        stubs: {
          RouterLink: {
            template: '<a><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain('83,240,525');
  });

  it('renders region', () => {
    const wrapper = mount(CountryCard, {
      props: {
        country: mockCountry,
      },
      global: {
        stubs: {
          RouterLink: {
            template: '<a><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain('Europe');
  });

  it('renders capital', () => {
    const wrapper = mount(CountryCard, {
      props: {
        country: mockCountry,
      },
      global: {
        stubs: {
          RouterLink: {
            template: '<a><slot /></a>',
          },
        },
      },
    });

    expect(wrapper.text()).toContain('Berlin');
  });
});
