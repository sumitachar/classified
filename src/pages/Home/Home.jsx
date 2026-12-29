import React, { useEffect, useState } from 'react';
import '@/css/style.css';
import BannerCarausel from './components/BannerCarausel';
import MostViewProject from './components/MostViewProject';
import TrandingProject from './components/TrandingProject';
import ProximiyProject from './components/ProximiyProject';
import ExclusiveProject from './components/ExclusiveProject';
import AboutUs from './components/AboutUs';
import ClientReview from './components/ClientReview';
import Testimonial from './components/Testimonial';
import SecondClientReview from './components/SecondClientReview';
import SearchTabs from './components/SearchTabs';
import RecentViews from './components/RecentViews';

const Home = () => {
  const [recentView, setRecentView] = useState([])
  // Read viewed properties from localStorage when component mounts
  useEffect(() => {
    const viewedProperties = JSON.parse(localStorage.getItem('viewedProperties') || '[]');
    setRecentView(viewedProperties)
    // You can use this data however you need:
    // - Pass it as a prop to child components
    // - Store it in state
    // - Send it to an API
  }, []);


  return (
    <>
      <BannerCarausel />
      <SearchTabs />
      <MostViewProject />
      <TrandingProject />
      <ProximiyProject />
      {recentView.length >1&&<RecentViews recentView={recentView}/>}
      <ExclusiveProject />
      <AboutUs />
      <ClientReview />
      <Testimonial />
      <SecondClientReview />
    </>
  );
};

export default Home;