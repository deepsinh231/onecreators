
import { createBrowserRouter } from "react-router-dom";
import { HedaAndFunt } from './Page'
import {
  LandingPages, Service, Error, Uxresearch,
  Uxuidesign, Designaudit, Usabilitytesting,
  Brandingdesign, Productdesign, Communicationdesign,
  Animation, Digitalmarketing, Mobileapplication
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
      {
        path: "*",
        element: <Error />,
      },
    ]
  },

]);


export default router;