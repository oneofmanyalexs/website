import styled from 'styled-components';
import { link, secondary, tertiary } from '../../constants/colors';
import { deviceSizes } from '../../constants/styleValues';

export const ServiceButton = styled.div`
  display: flex;
  flex-direction: row;
  border-radius: 5px;
  border-color: ${secondary};
  border-width: 1px;
  background-color: ${link};
  justify-content: center;
  align-items: center;
  margin: 12px;
`;

export const ServiceButtonIcon = styled.img`
  margin: 12px;
`;

export const ServiceButtonText = styled.div`
  color: ${tertiary};
  margin: 12px;
  @media ${deviceSizes.tablet} {
    font-size: 14px;
  }
`;
