import React from 'react'
import FeaturesHero from '../../components/features/FeaturesHero'
import Updates from '../../components/features/Updates'
import ProductFeatures from '../../components/features/ProductFeatures'
import ProductCards from '../../components/features/ProductCards'
import ProductChatbot from '../../components/features/ProductChatbot'
import Join from '../../components/features/Join'

const Feature = () => {
  return (
    <div>
      <FeaturesHero />
      <Updates />
      <ProductFeatures />
      <ProductCards />
      <ProductChatbot />
      <Join />
    </div>
  )
}

export default Feature
