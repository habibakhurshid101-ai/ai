import React from 'react'
import PricingCards from '../../components/home/PricingCards'
import PricingHero from '../../components/pricing/PricingHero'
import Services from '../../components/home/Services'

const Pricing = () => {
  return (
    <div>
      <PricingHero />
      <Services />
      <PricingCards />
    </div>
  )
}

export default Pricing
