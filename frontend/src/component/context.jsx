import {createContext, useState} from "react"

const SidebarContext = createContext();

const SidebarProvider = ({children}) => {

  const[sidebar, setsidebar] = useState(false)
return(
  <>
  <SidebarContext.Provider value = {{sidebar , setsidebar}}>{children}</SidebarContext.Provider>   
  </>
);
};

export {SidebarContext}

export default SidebarProvider 