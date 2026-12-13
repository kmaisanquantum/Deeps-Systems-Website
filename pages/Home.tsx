import React from 'react';
import Hero from '../components/Hero';
import BriefIntroduction from '../components/BriefIntroduction';
import OutcomeSolutionsSpotlight from '../components/OutcomeSolutionsSpotlight';
import VisitorsLog from '../components/VisitorsLog';
import Seo from '../components/Seo';

const Home: React.FC = () => {
  return (
    <>
      <Seo canonicalUrl="https://dspng.tech/" />
      <div className="relative">
        <Hero />
      </div>
      <BriefIntroduction />
      <OutcomeSolutionsSpotlight />
      <VisitorsLog />
    </>
  );
};

export default Home;
