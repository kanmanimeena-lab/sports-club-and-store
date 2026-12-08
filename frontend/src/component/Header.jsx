import {User,Bell,Menu} from "lucide-react"
import logo from "../assets/Logo.png"
import {SidebarContext} from "./context"
import { useContext } from "react"

const Header = () =>{

  const { setsidebar} = useContext(SidebarContext)

  return(

    <>
<div className="bg-[#080B1F] flex flex-row items-center justify-between">

  {/* Menu icon */}
  <Menu
    onClick={() => setsidebar(true)}
    size={20}
    className="ml-3 lg:hidden cursor-pointer text-white"
  />

  {/* Logo */}
  <div className="flex flex-row items-center lg:mx-10">
    <img src={logo} alt="sports logo" className="w-32" />

    <div className="flex flex-col">
      <h1 className="font-bold text-3xl text-[#FF7A1A] tracking-widest">
        SPORTSHUB
      </h1>
      <p className="text-sm text-[#C4B5FD]">
        ACADEMY & STORE
      </p>
    </div>
  </div>

  {/* Notifications and Profile */}
  <div className="flex flex-row gap-3 items-center mr-2 lg:mr-20">
    <Bell size={25} className="text-white cursor-pointer" />
    <User size={25} className="text-white cursor-pointer" />
  </div>

</div>

<div className="border border-[#35245C]"></div>


  </>
  )
}
export default Header