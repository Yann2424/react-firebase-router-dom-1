
import {Routes, Route} from "react-router-dom"
import Home from './page/Home'
import Navbar from './page/Navbar'
import Signup from './components/Signup'
import Private from './page/private/private'
import PrivateHome from './page/private/private-home/privateHome'
import SignIn from './components/Signin'


function App() {
  
  return (
    <>
      <SignIn/>
      <Signup/>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/private' element={<Private/>}>
          <Route path='/private/private-home' element={<PrivateHome/>}/>
        </Route>
      </Routes>
    </>
  )
}

export default App
