import styled from 'styled-components';
import { SIDE_HEADER_WIDTH } from '../../constants/values';
import { tertiary } from '../../constants/colors';
import { deviceSizes } from '../../constants/styleValues';

export const SideHeaderContainer = styled.div`
  display: flex;
  flex-direction: column;
  flex-grow: 1;
  height: 100%;
  position: fixed;
  height: windowSize.height;
  width: ${SIDE_HEADER_WIDTH}px;
  background-color: ${tertiary};
  z-index: 1;
  @media ${deviceSizes.tablet} {
    width: 100%;
  }
`;

export const Flag = styled.img`
  width: 80px;
  height: 50px;
  margin: 12px;
`;

export const FlagContainer = styled.div`
  margin: 40px;
  text-align: center;
`;

export const BetweenFlagsText = styled.div`
  text-align: center;
`;

export const NavLinkList = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

export const NavLink = styled.div`
  margin: 20px;
`;
