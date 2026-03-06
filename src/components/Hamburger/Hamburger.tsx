import React from 'react';
import { HamburgerButton, HamburgerIcon } from './styles';
import HamburgerIconSVG from '../../assets/icons/burger.svg';

type HamburgerProps = {
  onClick: any;
};

const Hamburger: React.FC<HamburgerProps> = (
  hamburgerProps: HamburgerProps
) => {
  return (
    <HamburgerButton onClick={hamburgerProps.onClick}>
      <HamburgerIcon src={HamburgerIconSVG} />
    </HamburgerButton>
  );
};

export default Hamburger;
