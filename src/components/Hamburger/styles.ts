import styled from 'styled-components';
import { deviceSizes } from '../../constants/styleValues';

export const HamburgerButton = styled.button`
  display: none;
  position: fixed;
  top: 12px;
  left: 12px;
  z-index: 2;
  justify-content: center;
  align-items: center;
  border-width: 0px;
  border-radius: 10px;
  background: rgba(256, 256, 256, 0.25);
  padding: 2px;
  @media ${deviceSizes.tablet} {
    display: block;
  }
`;

export const HamburgerIcon = styled.img`
  width: 60px;
  height: 60px;
`;
