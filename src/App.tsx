import { useState } from 'react';
import './App.css';
import AboveFold from './sections/AboveFold';
import SideHeader from './sections/SideHeader';
import { ContentList, Page } from './styles';
import { SECTIONS } from './constants/values';
import Section from './components/Section/Section';
import ThisOrThat from './sections/ThisOrThat';
import Reviews from './sections/Reviews';
import Hamburger from './components/Hamburger';
import Clients from './sections/Clients';
import Portfolio from './sections/Portfolio';

function App() {
  const [sideHeaderVisible, setSideHeaderVisible] = useState<boolean>(false);
  const toggleSideHeaderVisible = () =>
    setSideHeaderVisible(!sideHeaderVisible);
  return (
    <Page>
      <Hamburger onClick={toggleSideHeaderVisible} />
      <SideHeader
        visible={sideHeaderVisible}
        onClick={toggleSideHeaderVisible}
        setSideHeaderVisible={setSideHeaderVisible}
      />
      <ContentList>
        <AboveFold />
        {SECTIONS.map((section) => (
          <Section
            name={section.name}
            panelProperties={section.panelProperties}
            textBrick={section.textBrick}
            iconBlocks={section.iconBlocks}
            backgroundColor={section.backgroundColor}
          />
        ))}
        <ThisOrThat />
        <Reviews />
        <Clients />
        <Portfolio />
      </ContentList>
    </Page>
  );
}

export default App;
