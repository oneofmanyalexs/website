import styled from 'styled-components';
import { primary, tertiary } from '../../constants/colors';

interface Props {
  background: string;
}

export const ThisOrThatContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  background-color: ${primary};
  align-items: center;
  justify-content: center;
`;

export const OptionContainer = styled.div<Props>`
  display: flex;
  flex: 1;
  min-width: 400px;
  flex-wrap: wrap;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: ${(p) => p.background};
`;

export const Title = styled.div`
  font-size: 36px;
  color: ${tertiary};
  font-weight: 500;
  margin: 12px;
`;

export const Description = styled.div`
  font-size: 16px;
  color: ${tertiary};
  margin: 12px;
`;
