import styled from 'styled-components';
import { primary, tertiary } from '../../constants/colors';

export const ClientsContainer = styled.div`
  background-color: ${primary};
  padding: 24px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
`;

export const Title = styled.div`
  display: flex;
  flex: 1;
  font-size: 72px;
  color: ${tertiary};
`;

export const Logo = styled.img`
  object-fit: cover;
  margin: 12px;
  height: 200px;
  width: 200px;
`;
