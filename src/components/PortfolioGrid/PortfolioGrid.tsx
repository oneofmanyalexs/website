import React from 'react';
import { Link, PortfolioGridContainer, PortfolioImage } from './styles';
import { PortfolioGridItem } from '../../types/components';

type PortfolioGridProps = {
  items: PortfolioGridItem[];
};

const ratioMap: Record<string, number> = {
  '1:1': 1 / 1,
  '1:2': 1 / 2,
  '2:1': 2 / 1,
  '2:3': 2 / 3,
  '3:1': 3 / 1,
  '3:2': 3 / 2,
};

const PortfolioGrid: React.FC<PortfolioGridProps> = ({ items }) => {
  return (
    <PortfolioGridContainer>
      {items.map((item, index) => {
        const aspectRatio = item.ratio ? ratioMap[item.ratio] : 1;

        return (
          <Link
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            aspectRatio={aspectRatio}
          >
            <PortfolioImage src={item.image} alt={item.altText} />
          </Link>
        );
      })}
    </PortfolioGridContainer>
  );
};

export default PortfolioGrid;
