
import { createBrowserRouter } from "react-router-dom";
import { HedaAndFunt, Navbar } from './Page'
import {
  LandingPages, Service, Error, Uxresearch,
  Uxuidesign, Designaudit, Usabilitytesting,
  Brandingdesign, Productdesign, Communicationdesign,
  Animation, Digitalmarketing, Mobileapplication,
  Webapplication, Ecommerce, Enterpriseapplication,
  Customapplication, Arvrapplication, Gameart,
  UnrealGameDevelopment, UnityGameDevelopment,
  VrVrGameDevelopment, MobileGameDevelopment,
  AboutUs, PartnershipAndCollaboration, Careers,
  Blogs, Whitepapers, Projects, UiUxDesignPortfolio,
  TwpaFoodsPortfolio, UnitedCarePortfolio, NinosPreschoolPortfolio,
  AstrallegendsPortfolio, Czystyfoodsbrandproductdesign, Mybok,
  Designsforlastingimpact, Aiinfusedjourney, Mergingrealityanddigitalfantasy,
  Letstalk
} from './App_Page'

const router = createBrowserRouter([
  {
    path: "/",
    element: <HedaAndFunt />,
    children: [
      {
        path: '/',
        element: <LandingPages />,
      },
      {
        path: 'service',
        element: <Service />,
      },
      {
        path: 'lets-talk',
        element: <Letstalk />,
      },
      {
        path: 'designs-for-lasting-impact',
        element: <Designsforlastingimpact />,
      },
      {
        path: 'merging-reality-and-digital-fantasy',
        element: <Mergingrealityanddigitalfantasy />,
      },
      {
        path: 'aiinfusedjourney',
        element: <Aiinfusedjourney />,
      },
      { path: 'portfolio', element: <Projects /> },
      { path: 'projects', element: <Projects /> },
      { path: 'about-us', element: <AboutUs /> },
      { path: 'partnership-and-collaboration', element: <PartnershipAndCollaboration /> },
      { path: 'Careers', element: <Careers /> },
      { path: 'Blogs', element: <Blogs /> },
      { path: 'Whitepapers', element: <Whitepapers /> },
      { path: 'portfolio/ui-ux-design', element: <UiUxDesignPortfolio /> },
      { path: 'portfolio/twpa-foods', element: <TwpaFoodsPortfolio /> },
      { path: 'portfolio/united-care', element: <UnitedCarePortfolio /> },
      { path: 'portfolio/ninos-preschool', element: <NinosPreschoolPortfolio /> },
      { path: 'portfolio/astral-legends', element: <AstrallegendsPortfolio /> },
      { path: 'portfolio/czysty-foods-brand-product-design', element: <Czystyfoodsbrandproductdesign /> },
      { path: 'portfolio/my-bok', element: <Mybok /> },
      { path: 'service/ux-research', element: <Uxresearch /> },
      { path: 'service/ux-ui-design', element: <Uxuidesign /> },
      { path: 'service/design-audit', element: <Designaudit /> },
      { path: 'service/usability-testing', element: <Usabilitytesting /> },
      { path: 'service/branding-design', element: <Brandingdesign /> },
      { path: 'service/product-design', element: <Productdesign /> },
      { path: 'service/communication-design', element: <Communicationdesign /> },
      { path: 'service/animation', element: <Animation /> },
      { path: 'service/digital-marketing', element: <Digitalmarketing /> },
      { path: 'service/mobile-application', element: <Mobileapplication /> },
      { path: 'service/web-application', element: <Webapplication /> },
      { path: 'service/e-commerce', element: <Ecommerce /> },
      { path: 'service/enterprise-application', element: <Enterpriseapplication /> },
      { path: 'service/custom-application', element: <Customapplication /> },
      { path: 'service/ar-vr-application', element: <Arvrapplication /> },
      { path: 'service/game-art', element: <Gameart /> },
      { path: 'service/unreal-game-development', element: <UnrealGameDevelopment /> },
      { path: 'service/unity-game-development', element: <UnityGameDevelopment /> },
      { path: 'service/vr-vr-game-development', element: <VrVrGameDevelopment /> },
      { path: 'service/mobile-game-development', element: <MobileGameDevelopment /> },
      {
        path: "*",
        element: <><Navbar /><Error /></>,
      },
    ]
  },

]);


export default router;