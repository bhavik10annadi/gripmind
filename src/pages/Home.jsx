export default function Home(){
return(
 <div className="flex justify-center items-center h-screen bg-gray-100">

  <div className="bg-white p-10 rounded-lg shadow w-[600px] text-center">

   <h1 className="text-3xl font-bold mb-4">
    GripMind: Supporting Our Families.
   </h1>

   <p className="mb-6">
    We help seniors find 3D printed tools for arthritis
    and give students a way to learn with AI.
   </p>

   <div className="flex justify-center gap-4">

    <a href="/library" className="bg-blue-600 text-white px-4 py-2 rounded">
     View Library
    </a>

    <a href="/ai" className="border px-4 py-2 rounded">
     Talk to AI
    </a>

   </div>

  </div>

 </div>
)
}