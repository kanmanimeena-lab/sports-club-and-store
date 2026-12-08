import {BrowserRouter, Route, Routes} from "react-router-dom"
import Dashboard from "./component/dashboard"
import Header from "./component/Header"
import Athletics from "./component/athletics"
import Program from "./component/program"
import Sports from "./component/sports"
import './App.css';
import SidebarProvider  from "./component/context";
import Sidebar from "./component/sidebar"
import AthleteProvider from "./component/athleticscontext"

function App() {

  return (

  <SidebarProvider>
    <AthleteProvider>
       <BrowserRouter>
<div className = "hero-banner">
    <Header />

    <div className = "flex">

      <Sidebar />

<main className = "flex-1">
 
    <Routes>
      
      
      <Route path = "/dashboard" element = {<Dashboard />} />
      <Route path = "/athletics" element = {<Athletics />}/>
      <Route path = "/program" element = {<Program/>} />
      <Route path = "/sports" element = {<Sports/>} />
    </Routes>
   </main>
    
    </div>
    </div>
    </BrowserRouter>
    </AthleteProvider>
      </SidebarProvider>
  );
}

export default App;
