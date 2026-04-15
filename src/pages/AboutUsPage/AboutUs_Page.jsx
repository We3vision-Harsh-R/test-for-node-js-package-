import AboutWBMSection from "../../components/Sections_Components/AboutUs_Page_Sections/AboutWBMSection"
import PartnerSection from "../../components/Sections_Components/AboutUs_Page_Sections/PartnerSection"
import ValuesSection from "../../components/Sections_Components/AboutUs_Page_Sections/ValuesSection"
import "./AboutUs_Page.css"

function AboutUsPage() {
  return (
    <>
      <div className="about-us-page-main">
        <AboutWBMSection />
        <PartnerSection />
        <ValuesSection />
      </div>
    </>
  )
}

export default AboutUsPage
