import React from 'react';
import {
  ButtonContent,
  ButtonSubText,
  ButtonText,
  HeavyText,
  LargeButtonContainer,
  Main,
  PanelImage,
  SectionContainer,
  SectionTitle,
  SubContent,
  TextBrick,
} from './styles';
import { Element } from 'react-scroll';
import LargeButton from '../LargeButton';
import { IconBlockType } from '../../types/components';
import IconBlock from '../IconBlock';

type SectionProps = {
  name: string;
  panelProperties: {
    title?: string;
    subtitle?: string;
    image?: string;
  };
  textBrick: string;
  iconBlocks: IconBlockType[];
  backgroundColor: string;
};

const Section: React.FC<SectionProps> = ({
  name,
  panelProperties,
  textBrick,
  iconBlocks,
  backgroundColor,
}) => {
  return (
    <Element name={name}>
      <SectionContainer backgroundColor={backgroundColor}>
        <Main>
          {panelProperties.image && <PanelImage src={panelProperties.image} />}
          {(panelProperties.title || panelProperties.subtitle) && (
            <LargeButtonContainer>
              <LargeButton>
                <ButtonContent>
                  {panelProperties.title && (
                    <ButtonText>{panelProperties.title}</ButtonText>
                  )}
                  {panelProperties.subtitle && (
                    <ButtonSubText>{panelProperties.subtitle}</ButtonSubText>
                  )}
                </ButtonContent>
              </LargeButton>
            </LargeButtonContainer>
          )}
          <HeavyText>
            <SectionTitle>{name}</SectionTitle>
            <TextBrick>{textBrick}</TextBrick>
          </HeavyText>
        </Main>
        <SubContent>
          {iconBlocks.map((item: IconBlockType) => (
            <IconBlock
              icon={item.icon}
              title={item.title}
              description={item.description}
            />
          ))}
        </SubContent>
      </SectionContainer>
    </Element>
  );
};

export default Section;
