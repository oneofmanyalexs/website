import styled from 'styled-components';
import { primary, secondary, tertiary } from '../../constants/colors';
import { deviceSizes } from '../../constants/styleValues';

export const Service = styled.div`
  display: flex;
  flex-wrap: wrap;
`;

export const ServiceName = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  text-align: center;
  margin: 12px 24px;
  @media ${deviceSizes.tablet} {
    font-size: 14px;
    margin: 12px;
  }
`;

export const ServiceDescriptionContainer = styled.div`
  display: flex;
  flex: 1;
  align-items: center;
  justify-content: center;
  padding: 12px;
  border-radius: 5px;
  box-shadow: 2px 2px 0px ${primary};
  margin: 12px 24px;
  background-color: ${tertiary};
`;

export const ServiceTexts = styled.div`
  display: flex;
  flex-direction: column;
`;

export const ServiceDescription = styled.div`
  color: ${secondary};
  padding: 12px;
  font-size: 16;
  text-align: center;
  @media ${deviceSizes.tablet} {
    font-size: 14px;
  }
`;

export const ServiceIcon = styled.img`
  margin: 24px;
  @media ${deviceSizes.tablet} {
    margin: 12px;
  }
`;
