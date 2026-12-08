import {LayoutDashboard, PersonRunning,CalendarDays,ShoppingBag,ChartNoAxesColumn,Settings, X} from "lucide-react"
import {SidebarContext} from "./context"
import { useContext } from "react"
import {NavLink} from "react-router-dom"

const Sidebar = () =>
{

    const {sidebar,setsidebar} = useContext(SidebarContext)

  return(
<>
    
  {/*-----side bar-----*/}

<div className={`bg-[#160D36] w-64 h-screen m-0
  fixed top-0 left-0 z-50
  ${sidebar ? "block" : "hidden"}
  lg:static lg:block lg:min-h-screen lg:m-3`}>

<div className = "mx-3">

<div className = "flex flex-row justify-between items-center">
  <h2 className="text-[#C4B5FD] mt-5 tracking-wider text-xl">
  Main Menu
</h2>


  <X onClick={()=>{
    console.log("x clicked");
    setsidebar(false)}} size = {20} />
 
  </div>

<NavLink to = "/dashboard"
  className={({ isActive }) =>
    `flex flex-row items-center gap-2 mt-5 p-3 rounded-lg
    ${isActive ? "bg-[#4936B9] text-white" : "bg-transparent text-white"}`
  }
>
  <LayoutDashboard size={18} color="#FFFFFF" />
  <p className="text-white cursor-pointer transition-transform hover:scale-105">Dashboard</p>
</NavLink>


  <NavLink
  to="/athletics"
  className={({ isActive }) =>
    `flex flex-row items-center gap-2 mt-5 p-3 rounded-lg
    ${isActive ? "bg-[#4936B9] text-white" : "bg-transparent text-white"}`
  }
>
  <PersonRunning size={18} color="#C4B5FD" />
  <p className="transition-transform hover:scale-105 cursor-pointer">
    Athletes
  </p>
</NavLink>

  

 <div className = "flex flex-row items-center gap-2 mt-5">
  <CalendarDays size = {15} color ="#C4B5FD"/>
  <p className = "text-[#FFFFFF] transition-transform hover:scale-105 cursor-pointer">Programmes</p>
  </div>

 <div className = "border border-[#35245C] mt-5"></div>


 <h1 className = "text-[#C4B5FD] mt-5 tracking-wider text-xl">Management</h1>

 <NavLink to = "/sports" 
 className={({ isActive }) =>
    `flex flex-row items-center gap-2 mt-5 p-3 rounded-lg
    ${isActive ? "bg-[#4936B9] text-white" : "bg-transparent text-white"}`
  }>
  <ShoppingBag size = {18} color = "#FF7A1A" />
 <p className = "text-[#FFFFFF] transition-transform hover:scale-105 cursor-pointer">Sports Store</p>
 </NavLink>

 <div className = "flex flex-row items-center gap-2 mt-5">
<ChartNoAxesColumn size = {15} color ="#C4B5FD" />
 <p className = "text-[#FFFFFF] transition-transform hover:scale-105 cursor-pointer">Reports</p>
</div>


 <div className = "flex flex-row items-center gap-2 mt-5">
<Settings size = {15} color ="#C4B5FD"/>
 <p className = "text-[#FFFFFF] transition-transform hover:scale-105 cursor-pointer">Settings</p>
 </div>

</div>
  
</div>
</>

  )
}

export default Sidebar