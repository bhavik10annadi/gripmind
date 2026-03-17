import { BrowserRouter,Routes,Route } from "react-router-dom"

import Navbar from "./components/Navbar"
import Home from "./pages/Home"
import Library from "./pages/Library"
import AIHelper from "./pages/AIHelper"

function App(){

return(

 <BrowserRouter>

  <Navbar/>

  <Routes>

   <Route path="/" element={<Home/>}/>
   <Route path="/library" element={<Library/>}/>
   <Route path="/ai" element={<AIHelper/>}/>

  </Routes>

 </BrowserRouter>

)

}

export default App
