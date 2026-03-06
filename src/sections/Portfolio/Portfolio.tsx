import PortfolioGrid from '../../components/PortfolioGrid';
import { PORTFOLIO_ITEMS, PORTFOLIO_TITLE } from '../../constants/values';
import { PortfolioContainer, Title } from './styles';

const Portfolio = () => {
  return (
    <PortfolioContainer>
      <Title>{PORTFOLIO_TITLE}</Title>
      <PortfolioGrid items={PORTFOLIO_ITEMS} />
    </PortfolioContainer>
  );
};

export default Portfolio;
