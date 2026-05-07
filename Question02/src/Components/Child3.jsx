import { useContext } from "react";
import My_Store from "./My_Store"
function Child3() {
    let{name,age} = useContext(My_Store)
return(
    <div>
        Child3
        <h1>Name:{name}</h1>
        <p>Age:{age}</p>
    </div>
)
    
} export default Child3;
