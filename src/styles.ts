import styled from 'styled-components';
import { SIDE_HEADER_WIDTH } from './constants/values';
import { deviceSizes } from './constants/styleValues';

export const Page = styled.div`
  display: flex;
  flexdirection: row;
`;

export const ContentList = styled.div`
  margin-left: ${SIDE_HEADER_WIDTH}px;
  @media ${deviceSizes.tablet} {
    margin-left: 0px;
  }
`;
