import React from 'react';
// import Header from '../Components/Header'; 
import Driven from '../Components/Driven'; // <--- Import kiya
import Book from '../Components/Book'; // <--- Import kiya
import Slider from '../Components/Slider';
import Empowering from '../Components/Empowering';
import Transform from '../Components/Transform';
import Services from '../Components/Services';
import Strategic from '../Components/Strategic';
import Smart from '../Components/Smart';
import Clients from '../Components/Clients';
import Capter from '../Components/Capter';
import Meet from '../Components/Meet';
import Easily from '../Components/Easily';
import Getting from '../Components/Getting';
// import Footer from '../Components/Footer';


const Index = () => {
  return (
    <div>
      {/* Header ko yahan call kiya gaya hai */}
      {/* <Header /> */}
      <Driven /> 
      <Book/>
      <Slider/>
      <Empowering/>
      <Transform/>
      <Services/>
      <Strategic/>
      <Smart/>
      <Clients/>
      <Capter/>
      <Meet/>
      <Easily/>
      <Getting/>
      {/* <Footer/> */}

     
    </div>
  );
};

export default Index;