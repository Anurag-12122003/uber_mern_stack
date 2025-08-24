import { Route, Routes } from "react-router-dom"
import Homepage from "./pages/StartPage"
import UserLogin from "./pages/UserLogin"
import UserSignup from "./pages/UserSignup"
import Captainlogin from "./pages/Captainlogin"
import CaptainSignup from "./pages/CaptainSignup"
import UserProtectWrapper from "./protect/UserProtectWrapper"
import Home from "./pages/Home"
import CaptainLogout from "./pages/CaptianLogout"
import UserLogout from "./pages/UserLogout"
import Riding from "./pages/Riding"
import CaptianProtectWrapper from "./protect/CaptianProtectWrapper"
import CaptianHome from "./pages/CaptianHome"

function App() {


  return (
    <>
      <Routes>
        <Route path="/" element={<Homepage />} />
        <Route path='/login' element={<UserLogin />} />
        <Route path='/ride' element={<Riding />} />
        <Route path='/signup' element={<UserSignup />} />
        <Route path='/captain-login' element={<Captainlogin />} />
        <Route path='/captain-signup' element={<CaptainSignup />} />

        <Route path='/home'
          element={
            <UserProtectWrapper>
              <Home />
            </UserProtectWrapper>
          } />
        <Route path='/captain-home'
          element={
            <CaptianProtectWrapper>
              <CaptianHome />
            </CaptianProtectWrapper>
          } />
        

        <Route path='/user/logout'
          element={<UserProtectWrapper>
            <UserLogout />
          </UserProtectWrapper>
          } />

        <Route path='/captain/logout'
          element={<UserProtectWrapper>
            <CaptainLogout />
          </UserProtectWrapper>
          } />
      </Routes>
    </>
  )
}

export default App
