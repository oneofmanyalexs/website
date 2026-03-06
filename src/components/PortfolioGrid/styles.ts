import styled from 'styled-components';
import { deviceSizes, PORTFOLIO_ITEM_GAP } from '../../constants/styleValues';

interface LinkProps {
  aspectRatio: number;
}

export const PortfolioGridContainer = styled.div`
  column-count: 4;
  column-gap: ${PORTFOLIO_ITEM_GAP}px;
  width: 100%;
  margin: 0 auto;
  @media ${deviceSizes.tablet} {
    column-count: 2;
  }
  @media ${deviceSizes.mobile} {
    column-count: 1;
  }
`;

export const Link = styled.a<LinkProps>`
  display: block;
  width: 100%;
  margin-bottom: 16px;
  border-radius: 5px;
  overflow: hidden;
  break-inside: avoid;
  aspect-ratio: ${(props) => props.aspectRatio};
`;

export const PortfolioImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;
