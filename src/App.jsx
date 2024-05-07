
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
        element: <><Navbar /><Service /></>,
      },
      {
        path: 'lets-talk',
        element: <><Navbar /><Letstalk /></>,
      },
      {
        path: 'designs-for-lasting-impact',
        element: <><Navbar /><Designsforlastingimpact /></>,
      },
      {
        path: 'merging-reality-and-digital-fantasy',
        element: <><Navbar /><Mergingrealityanddigitalfantasy /></>,
      },
      {
        path: 'aiinfusedjourney',
        element: <><Navbar /><Aiinfusedjourney /></>,
      },
      { path: 'portfolio', element: <><Navbar /><Projects /> </> },
      { path: 'projects', element: <><Navbar /><Projects /> </> },
      { path: 'about-us', element: <><Navbar /><AboutUs /></> },
      { path: 'partnership-and-collaboration', element: <><Navbar /><PartnershipAndCollaboration /> </> },
      { path: 'Careers', element: <><Navbar /><Careers /> </> },
      { path: 'Blogs', element: <><Navbar /><Blogs /> </> },
      { path: 'Whitepapers', element: <><Navbar /><Whitepapers /> </> },
      { path: 'portfolio/ui-ux-design', element: <><Navbar /><UiUxDesignPortfolio /> </> },
      { path: 'portfolio/twpa-foods', element: <><Navbar /><TwpaFoodsPortfolio /> </> },
      { path: 'portfolio/united-care', element: <><Navbar /><UnitedCarePortfolio /> </> },
      { path: 'portfolio/ninos-preschool', element: <><Navbar /><NinosPreschoolPortfolio /> </> },
      { path: 'portfolio/astral-legends', element: <><Navbar /><AstrallegendsPortfolio /> </> },
      { path: 'portfolio/czysty-foods-brand-product-design', element: <><Navbar /><Czystyfoodsbrandproductdesign /> </> },
      { path: 'portfolio/my-bok', element: <><Navbar /><Mybok /> </> },
      { path: 'service/ux-research', element: <><Navbar /><Uxresearch /> </> },
      { path: 'service/ux-ui-design', element: <><Navbar /><Uxuidesign /> </> },
      { path: 'service/design-audit', element: <><Navbar /><Designaudit /> </> },
      { path: 'service/usability-testing', element: <><Navbar /><Usabilitytesting /> </> },
      { path: 'service/branding-design', element: <><Navbar /><Brandingdesign /> </> },
      { path: 'service/product-design', element: <><Navbar /><Productdesign /> </> },
      { path: 'service/communication-design', element: <><Navbar /><Communicationdesign /> </> },
      { path: 'service/animation', element: <><Navbar /><Animation /> </> },
      { path: 'service/digital-marketing', element: <><Navbar /><Digitalmarketing /> </> },
      { path: 'service/mobile-application', element: <><Navbar /><Mobileapplication /> </> },
      { path: 'service/web-application', element: <><Navbar /><Webapplication /> </> },
      { path: 'service/e-commerce', element: <><Navbar /><Ecommerce /> </> },
      { path: 'service/enterprise-application', element: <><Navbar /><Enterpriseapplication /> </> },
      { path: 'service/custom-application', element: <><Navbar /><Customapplication /> </> },
      { path: 'service/ar-vr-application', element: <><Navbar /><Arvrapplication /> </> },
      { path: 'service/game-art', element: <><Navbar /><Gameart /> </> },
      { path: 'service/unreal-game-development', element: <><Navbar /><UnrealGameDevelopment /> </> },
      { path: 'service/unity-game-development', element: <><Navbar /><UnityGameDevelopment /> </> },
      { path: 'service/vr-vr-game-development', element: <><Navbar /><VrVrGameDevelopment /> </> },
      { path: 'service/mobile-game-development', element: <><Navbar /><MobileGameDevelopment /> </> },
      {
        path: "*",
        element: <><Navbar /><Error /></>,
      },
    ]
  },

]);


export default router;