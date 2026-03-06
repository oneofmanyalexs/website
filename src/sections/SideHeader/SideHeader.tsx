import { BETWEEN_FLAGS_TEXT, SECTIONS } from '../../constants/values';
import {
  BetweenFlagsText,
  Flag,
  FlagContainer,
  NavLink,
  NavLinkList,
  SideHeaderContainer,
} from './styles';
import topFlag from '../../assets/images/americanFlag.png';
import bottomFlag from '../../assets/images/japaneseFlag.png';
import { Link } from 'react-scroll';
import useSize from '../../Hooks/useSize';
import { TABLET_WIDTH } from '../../constants/styleValues';
import { Dispatch, SetStateAction } from 'react';

type SideHeaderProps = {
  visible: boolean;
  setSideHeaderVisible: Dispatch<SetStateAction<boolean>>;
  onClick: () => void;
};

const SideHeader: React.FC<SideHeaderProps> = (
  sideHeaderProps: SideHeaderProps
) => {
  const windowSize = useSize();
  const sideHeaderContainerStyle: React.CSSProperties = {
    ...StyleSheet,
    display:
      windowSize.width < TABLET_WIDTH && !sideHeaderProps.visible
        ? 'none'
        : 'flex',
  };

  return (
    <SideHeaderContainer style={sideHeaderContainerStyle}>
      <FlagContainer>
        <Flag src={topFlag} alt={'American Flag'} />
        <BetweenFlagsText>{BETWEEN_FLAGS_TEXT}</BetweenFlagsText>
        <Flag src={bottomFlag} alt={'Japanese Flag'} />
      </FlagContainer>
      <NavLinkList>
        {SECTIONS.map((item) => (
          <Link
            to={item.name}
            spy={true}
            smooth={true}
            offset={0}
            duration={500}
          >
            <NavLink
              onClick={() => sideHeaderProps.setSideHeaderVisible(false)}
            >
              {item.name}
            </NavLink>
          </Link>
        ))}
      </NavLinkList>
    </SideHeaderContainer>
  );
};

export default SideHeader;
