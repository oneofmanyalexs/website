import React from 'react';

import OfferedService from '../../components/Service';
import useSize from '../../Hooks/useSize';
import {
  FIRST_SERVICE_DESCRIPTION,
  FIRST_SERVICE_NAME,
  LEARN_MORE_BUTTON_TEXT,
  NAME,
  SECOND_SERVICE_DESCRIPTION,
  SECOND_SERVICE_NAME,
} from '../../constants/values';
import serviceIcon1 from '../../assets/images/racoon1.jpeg';
import serviceIcon2 from '../../assets/images/raccoon3.jpeg';
import learnMoreIcon from '../../assets/images/racoon2.jpeg';
import { AboveFoldContainer, Name, Services } from './styles';
import { TABLET_WIDTH } from '../../constants/styleValues';

const AboveFold = () => {
  const windowSize = useSize();
  const aboveFoldStyle: React.CSSProperties = {
    ...StyleSheet,
    height: windowSize.width < TABLET_WIDTH ? 'auto' : windowSize.height,
  };

  return (
    <AboveFoldContainer style={aboveFoldStyle}>
      <Name>{NAME}</Name>
      <Services>
        <OfferedService
          serviceName={FIRST_SERVICE_NAME}
          icon={serviceIcon1}
          serviceDescription={FIRST_SERVICE_DESCRIPTION}
          serviceButtonText={LEARN_MORE_BUTTON_TEXT}
          learnMoreIcon={learnMoreIcon}
        />
        <OfferedService
          serviceName={SECOND_SERVICE_NAME}
          icon={serviceIcon2}
          serviceDescription={SECOND_SERVICE_DESCRIPTION}
          serviceButtonText={LEARN_MORE_BUTTON_TEXT}
          learnMoreIcon={learnMoreIcon}
        />
      </Services>
    </AboveFoldContainer>
  );
};

export default AboveFold;
