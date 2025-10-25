import React from 'react'
import Hero from '../../components/home/Hero'
import Productivity from '../../components/home/Productivity'
import Aicards from '../../components/home/Aicards'
import Hire from '../../components/home/Hire'
import Services from '../../components/home/Services'
import Testimonials from '../../components/home/Testimonials'
import Features from '../../components/home/Features'
import PricingCards from '../../components/home/PricingCards'
import FeatureSection from '../../components/home/FeatureSection'
import FaqSection from '../../components/home/FaqSection'

const Home = () => {
  return (
    <div>
      <Hero />
      <Productivity />
      <Aicards />
      <Hire />
      <Services />
      <Features />
      <Testimonials />
      <PricingCards />
      <FeatureSection />
      <FaqSection />
    </div>
  )
}

export default Home
