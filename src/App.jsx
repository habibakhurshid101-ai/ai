import React from 'react'
import Footer from './components/Footer';
import Header from './components/Header';
import { Route, Routes } from 'react-router-dom';
import Feature from './pages/features/index';
import Solutions from './pages/solutions/index';
import SolutionDetail from './components/solution-detail/SolutionDetails';
import HowItWork from './pages/How-It-Work';
import Blog from './pages/blog/index';
import Pricing from './pages/pricing/index';
import AboutUs from './pages/about-us/index';
import ContactUs from './pages/contact-us/index'; 
import Home from './pages/home/index';
const App = () => {
  return (
    <div>
      <Header />
     <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/features" element={ <Feature />} />
      <Route path="/solutions" element={ <Solutions />} />
      <Route path="/solution-detail" element={ <SolutionDetail />} />
      <Route path='/how-it-works' element={<HowItWork />} />
      <Route path='/blog' element={ <Blog />} />
      <Route path='/pricing' element={<Pricing />} />  
      <Route path='/about-us' element={<AboutUs />} />
      <Route path='/contact-us' element={<ContactUs />} />
     </Routes>
      <Footer />
    </div>
  )
}

export default App;
