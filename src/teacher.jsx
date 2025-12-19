import { useNavigate } from "react-router-dom";
import Nafigation from "./navigation";
export default function Teacher(){
    const check = JSON.parse(localStorage.getItem('logged'));
    const Navigate = useNavigate()
    if(!check){
        return Navigate('/login')
    }
    return(
        <>
        <Nafigation />
        <div className="teacherboard">
            
            <h1>hello {check.name} you're best teacher</h1>
        </div>
        </>
    )
}