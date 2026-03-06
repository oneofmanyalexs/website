import { PortfolioGridItem } from '../types/components';
import { highlight, primary, secondary, tertiary } from './colors';
import { Images } from './images';

export const SIDE_HEADER_WIDTH = 200;
export const BUTTON_ICON_SIZE = 25;
export const LARGE_ICON_SIZE = 100;
export const NAME = 'Alex Lee';
export const LEARN_MORE_BUTTON_TEXT = 'Learn More';
export const FIRST_SERVICE_NAME = 'Traductrice freelance Chinois & Francais';
export const FIRST_SERVICE_DESCRIPTION =
  'Je traduis vos textes du chinois vers le francais';
export const SECOND_SERVICE_NAME = 'name of service';
export const SECOND_SERVICE_DESCRIPTION =
  'Je traduis vos textes du chinois vers le francais';
export const BETWEEN_FLAGS_TEXT = 'Something goes here :)';
export const ICON_BLOCK_ICON_SIZE = 100;
export const PANEL_IMAGE_SIZE = 200;
export const SCORE_CATEGORY_ICON_SIZE = 20;
export const REVIEWER_AVATAR_SIZE = 40;
const SUBTRANSLATIONS = [
  {
    icon: Images.raccoon4,
    title: 'raccoons',
    description:
      'so you want to know more about raccoons huh well let me tell you raccoons are marsupials and are more closely related to slow loris than to dogs, even raccoon dogs!',
  },
  {
    icon: Images.raccoon5,
    title: 'raccoons ok',
    description: 'some more about raccoons very interesting yes',
  },
  {
    icon: Images.raccoon6,
    title: 'yes more raccons',
    description:
      'this is the last sub button area about raccoons dunno what else to say about raccoons',
  },
];
const REDACTIONS = [
  {
    icon: Images.raccoon4,
    title: 'redactions',
    description:
      'so you want to know more about raccoons huh well let me tell you raccoons are marsupials and are more closely related to slow loris than to dogs, even raccoon dogs!',
  },
  {
    icon: Images.raccoon5,
    title: 'redactions ok',
    description: 'some more about raccoons very interesting yes',
  },
  {
    icon: Images.raccoon6,
    title: 'yes more redactions',
    description:
      'this is the last sub button area about raccoons dunno what else to say about raccoons',
  },
  {
    icon: Images.raccoon1,
    title: 'yes a 4th raccoon',
    description:
      'this is the last sub button area about raccoons dunno what else to say about raccoons',
  },
];

const QUALIFICATIONS = [
  {
    icon: Images.raccoon1,
    title: 'My Big American School Name',
    description: 'I am really smart',
  },
  {
    icon: Images.raccoon2,
    title: 'My Certification?',
    description: 'I attempted the JLPT :)',
  },
  {
    icon: Images.raccoon3,
    title: 'I lived in the USA',
    description:
      'I lived in California (2nd best west coast na city behind Vancouver, Canada)',
  },
];

export const SECTIONS = [
  {
    name: 'Translations',
    iconBlocks: SUBTRANSLATIONS,
    textBrick:
      'yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap yap ',
    panelProperties: {
      title: 'Button Title',
      subtitle: 'panelProperties.subtitle',
    },
    backgroundColor: tertiary,
  },
  {
    name: 'Redactions',
    iconBlocks: REDACTIONS,
    textBrick:
      'SECTIONS[1].textBrick - yap yap yap yap yap ajsdjka sd hasj dhsakj hdsjak hdsjah dkjash djhsa kjdhsa jkdhsaj khadkj hsjdh sakjhd jashd ksjah djkash jksah kjdshak jhsajk hdsakjhd sajhd kjash ask',
    panelProperties: {
      title: 'Redactions Button Title',
      subtitle: 'panelProperties.subtitle (optional)',
    },
    backgroundColor: highlight,
  },
  {
    name: 'Who I Am',
    iconBlocks: QUALIFICATIONS,
    textBrick: `SECTIONS[2].textBrick - sad lsaj dkslja dlksja djsaljd sklaj ldsja dksja ldjas kdjsal jdsakj dlsakj dklsaj dlksaj kldjsa lkdsja lkdsja lkjdsal jsal kdjsakl jdsalk jdsaklj slakj dsklaj dsakljd lasj dsklaj dsklaj dlskaj dklsaj dklsaj dlksaj ldjsa kldjsa kldjsalk jdsakl jdsakl jdsklaj dlksja kldsja kljdsalk jdskla`,
    panelProperties: {
      image: Images.raccoon5,
    },
    backgroundColor: tertiary,
  },
];

export const THIS_OR_THAT_OPTIONS = [
  {
    title: 'ARE YOU A BIG ENTERPRISE?',
    description: 'I want lots of money!',
    buttonText: 'Discuss your project',
    background: primary,
  },
  {
    title: 'ARE you an agency?',
    description: 'maybe i can spare a moment of my time for you',
    buttonText: 'contact me i guess',
    background: secondary,
  },
];

export const REVIEWS_TITLE = 'Client Reviews';

export const SCORES_CATEGORIES = [
  {
    icon: Images.raccoon3,
    name: 'Quality',
  },
  {
    icon: Images.raccoon1,
    name: 'Respect of Deadlines',
  },
  {
    icon: Images.americanFlag,
    name: 'Communication',
  },
];

export const FEEDBACK_LIST = [
  {
    name: 'Olivier',
    company: 'Wakanim',
    date: new Date(2021, 19, 7),
    avatar:
      'https://media.npr.org/assets/img/2017/04/25/istock-115796521-ab56cfd5611f3b604708c444248c91414f648ba4.jpg?s=800&c=85&f=webp',
    scores: [5, 5, 5],
    details:
      'Alex translated some of my tax documents from squirrel to raccoon to help with my immigration procedures munch munch munch i love peanuts',
  },
  {
    name: 'Monolingual Fox',
    company: 'Google',
    date: new Date(1992, 6, 20),
    avatar:
      'https://maymont.org/wp-content/uploads/2020/04/banner-red-fox-1400x934.jpg',
    scores: [5, 4, 5],
    details:
      'Alex translated a will of a deceased family member very favourably for me and I am rich now',
    background: secondary,
  },
];

export const CLIENTS_TITLE = 'Clients';
export const PORTFOLIO_TITLE = 'Portfolio';

export const PORTFOLIO_ITEMS: PortfolioGridItem[] = [
  {
    image:
      'https://cdn.posteritati.com/posters/000/000/027/634/war-and-peace-md-web.jpg',
    altText: 'Movie Poster: War and Peace',
    link: 'https://cdn.posteritati.com/posters/000/000/027/634/war-and-peace-md-web.jpg',
    ratio: '2:3',
  },
  {
    image: 'https://m.media-amazon.com/images/I/71AUyL6rLdL.jpg',
    altText: 'Movie Poster: Terminator',
    link: 'https://m.media-amazon.com/images/I/71AUyL6rLdL.jpg',
    ratio: '2:3',
  },
  {
    image:
      'https://cdn.displate.com/artwork/270x380/2024-07-08/0b6e6b90b11461176e5975e5088b033d_9a1aef6be2f63300abe7b5f84b491f63.jpg',
    altText: 'Movie Poster: Raccoon Movie',
    link: 'https://cdn.displate.com/artwork/270x380/2024-07-08/0b6e6b90b11461176e5975e5088b033d_9a1aef6be2f63300abe7b5f84b491f63.jpg',
    ratio: '1:3',
  },
  {
    image: 'https://st.cdjapan.co.jp/pictures/l/05/09/DWBF-10142.jpg',
    altText: 'Movie Poster: Bee Movie',
    link: 'https://cdn.posteritati.com/posters/000/000/027/634/war-and-peace-md-web.jpg',
    ratio: '2:3',
  },
  {
    image:
      'https://cdn.posteritati.com/posters/000/000/038/084/akira-sm-web.jpg',
    altText: 'Movie Poster: Akira',
    link: 'https://cdn.posteritati.com/posters/000/000/038/084/akira-sm-web.jpg',
    ratio: '1:1',
  },
  {
    image:
      'https://www.originalfilmart.com/cdn/shop/products/spinout_1966_japanese_original_film_art_1600x.jpg?v=1551803895',
    altText: 'Movie Poster: Old Movie',
    link: 'https://www.originalfilmart.com/cdn/shop/products/spinout_1966_japanese_original_film_art_1600x.jpg?v=1551803895',
    ratio: '1:3',
  },
  {
    image:
      'https://lumiere-a.akamaihd.net/v1/images/star-wars-japanese-posters-4-esb_11621b64.jpeg?region=0,0,503,714',
    altText: 'Movie Poster: Star Wars',
    link: 'https://lumiere-a.akamaihd.net/v1/images/star-wars-japanese-posters-4-esb_11621b64.jpeg?region=0,0,503,714',
    ratio: '3:1',
  },
];
