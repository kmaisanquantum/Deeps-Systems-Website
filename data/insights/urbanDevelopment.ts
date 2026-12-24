export interface UrbanDevelopmentArticle {
  id: string;
  title: string;
  shortTitle: string;
  summary: string;
  label: string;
  href: string;
}

export const URBAN_SERIES_TITLE = 'Urban Development & Public Services';
export const URBAN_SERIES_SHORT = 'Urban Development';
export const URBAN_SERIES_DESCRIPTION =
  'Commentary on the infrastructure, public amenities and services that shape everyday life in Papua New Guinea’s towns and cities.';
export const URBAN_SERIES_URL = '/insights#urban-development-public-services';

export const urbanDevelopmentArticles: UrbanDevelopmentArticle[] = [
  {
    id: 'port-moresby-bus-stops-public-amenities',
    title: 'Modernising Port Moresby’s Bus Stops and Public Amenities',
    shortTitle: 'Modernising Port Moresby’s Bus Stops',
    summary:
      'How safer bus stops, better public amenities and CCTV-supported transport management could improve daily life in Port Moresby.',
    label: 'Urban development',
    href: '/insights/modernising-port-moresby-bus-stops-and-public-amenities',
  },
];
