import { useState } from "react";
import My_Store from "./Components/My_Store";
import Child1 from "./Components/Child1";

function App(){
  const[name,setName] = useState("Tannu ")
  const[age,setAge] = useState(18)
  
  return(
    <My_Store.Provider value={{name,age}}>
          <Child1/>
    </My_Store.Provider>
  )
}

export default App;
