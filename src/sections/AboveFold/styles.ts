import styled from 'styled-components';
import { primary, tertiary } from '../../constants/colors';

export const AboveFoldContainer = styled.div`
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  background-color: ${primary};
`;

export const Name = styled.div`
  font-size: 200px;
  color: ${tertiary};
  margin: 16px;
`;

export const Services = styled.div`
  width: 100%;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  font-size: 32px;
  font-weight: 500;
  color: ${tertiary};
  flex-wrap: wrap;
`;
