import Hero from "../../components/Sections_Components/Home_Page_Sections/Hero"
import SystemOverview from "../../components/Sections_Components/Home_Page_Sections/SystemOverview"
import BuildForScale from "../../components/Sections_Components/Home_Page_Sections/BuildForScale"
import MajorFeatures from "../../components/Sections_Components/Home_Page_Sections/MajorFeatures"
import JoinFutureSection from "../../components/Sections_Components/Home_Page_Sections/JoinFutureSection"
import PricingCardsSection from "../../components/Sections_Components/Pricings_Page_Sections/PricingCardsSection"
import SavalJavabHome from "../../components/Sections_Components/Home_Page_Sections/SavalJavabHome"
import OurLiveLocation from "../../components/Sections_Components/Home_Page_Sections/OurLiveLocation"
import BrandingSection from "../../components/Sections_Components/Home_Page_Sections/BrandingSection"

function HomePage() {
  return (
    <>
      <Hero /> 
      <SystemOverview />
      <BuildForScale />
      <MajorFeatures />
      <JoinFutureSection />
      <PricingCardsSection />
      <SavalJavabHome />
      <OurLiveLocation />
      <BrandingSection />
    </>
  )
}

export default HomePage