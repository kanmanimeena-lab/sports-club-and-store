import {createContext, useState} from "react"

const AthleteContext = createContext();

const AthleteProvider = ({children}) =>{

const [athletes , setathletes] = useState([])

  return(
  <AthleteContext.Provider value = {{athletes , setathletes}}>
    {children}
  </AthleteContext.Provider>
)}

export {AthleteContext}
export default AthleteProvider
