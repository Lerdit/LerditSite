import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Capabilities from './pages/Capabilities'
import CapabilityDetail from './pages/CapabilityDetail'
import Work from './pages/Work'
import CaseStudy from './pages/CaseStudy'
import Studio from './pages/Studio'
import Process from './pages/Process'
import Contact from './pages/Contact'
import Journal from './pages/Journal'
import Article from './pages/Article'
import Careers from './pages/Careers'
import NotFound from './pages/NotFound'

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true,                    element: <Home /> },
      { path: 'capabilities',           element: <Capabilities /> },
      { path: 'capabilities/:slug',     element: <CapabilityDetail /> },
      { path: 'work',                   element: <Work /> },
      { path: 'work/:slug',             element: <CaseStudy /> },
      { path: 'studio',                 element: <Studio /> },
      { path: 'process',                element: <Process /> },
      { path: 'contact',                element: <Contact /> },
      { path: 'journal',                element: <Journal /> },
      { path: 'journal/:slug',          element: <Article /> },
      { path: 'careers',                element: <Careers /> },
      { path: '*',                      element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
