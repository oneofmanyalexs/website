import { JSX } from 'react';
import { LOGOS } from '../../constants/logos';
import { CLIENTS_TITLE, SIDE_HEADER_WIDTH } from '../../constants/values';
import useSize from '../../Hooks/useSize';
import { ClientsContainer, Logo, Title } from './styles';
import { Splide, SplideSlide } from '@splidejs/react-splide';
import '@splidejs/react-splide/css';
import { TABLET_WIDTH } from '../../constants/styleValues';
import { AutoScroll } from '@splidejs/splide-extension-auto-scroll';
import {
  CLIENT_AUTOSCROLL_SPEED,
  CLIENT_LOGOS_AMOUNT,
  CLIENT_LOGOS_AMOUNT_TABLET,
  CLIENT_LOGOS_GAP,
  PAUSE_CLIENTS_ON_FOCUS,
  PAUSE_CLIENTS_ON_HOVER,
} from '../../constants/settings';

const Clients = () => {
  const { width } = useSize();

  // Decide how many logos per slide based on width
  const chunkSize =
    width < TABLET_WIDTH ? CLIENT_LOGOS_AMOUNT_TABLET : CLIENT_LOGOS_AMOUNT;

  return (
    <ClientsContainer>
      <Title>{CLIENTS_TITLE}</Title>
      <Splide
        aria-label="Clients"
        options={{
          width: width - SIDE_HEADER_WIDTH - 100,
          gap: CLIENT_LOGOS_GAP,
          type: 'loop',
          autoScroll: {
            speed: CLIENT_AUTOSCROLL_SPEED,
            pauseOnHover: PAUSE_CLIENTS_ON_HOVER,
            pauseOnFocus: PAUSE_CLIENTS_ON_FOCUS,
          },
        }}
        extensions={{ AutoScroll }}
      >
        {LOGOS.reduce((slides, _, i) => {
          if (i % chunkSize === 0) {
            slides.push(
              <SplideSlide key={i}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-around',
                    gap: '1rem',
                    flexWrap: 'wrap',
                  }}
                >
                  {LOGOS.slice(i, i + chunkSize).map((logo, j) => (
                    <Logo key={j} src={logo} />
                  ))}
                </div>
              </SplideSlide>
            );
          }
          return slides;
        }, [] as JSX.Element[])}
      </Splide>
    </ClientsContainer>
  );
};

export default Clients;
