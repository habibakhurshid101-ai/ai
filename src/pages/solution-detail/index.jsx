import React from 'react'
import SolutionHero from '../../components/solutions/SolutionHero'
import SolutionDetails from '../../components/solution-detail/SolutionDetails'
import ChallengeSection from '../../components/solution-detail/ChallengeSection'
import Aicards from '../../components/home/Aicards'

const SolutionDetail = () => {
  return (
    <div>
      <SolutionHero />
      <SolutionDetails />
      <ChallengeSection />
      <Aicards />
    </div>
  )
}

export default SolutionDetail
