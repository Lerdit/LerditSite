import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Ruler from './Ruler'
import Footer from './Footer'
import ScrollToTop from './ScrollToTop'

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <Nav />
      {/* <Ruler /> */}
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
