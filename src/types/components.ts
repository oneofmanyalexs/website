export type IconBlockType = {
  icon: string;
  title: string;
  description: string;
};

export type PortfolioGridItem = {
  image: string; // imported image path
  link: string;
  altText: string;
  ratio?: '1:1' | '2:3' | '3:2' | '3:1' | '1:3' | undefined;
};
