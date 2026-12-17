import { Outlet } from 'react-router'
import HeartTransition from '../components/HeartTransition'
import { TreasureHuntHUD, TreasureHuntProvider } from '../components/TreasureHunt'

const Layout = () => {
  return (
    <TreasureHuntProvider>
      <HeartTransition>
        <Outlet />
      </HeartTransition>
      <TreasureHuntHUD />
    </TreasureHuntProvider>
  )
}

export default Layout
