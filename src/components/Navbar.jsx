import { Link } from "react-router-dom"

export default function Navbar(){
return(
 <div className="flex justify-between items-center p-4 shadow bg-white">
  <h1 className="font-bold text-xl text-blue-600">GripMind</h1>

  <div className="flex gap-6">
   <Link to="/">Home</Link>
   <Link to="/library">3D Library</Link>
   <Link to="/ai">AI Helper</Link>
  </div>
 </div>
)
}