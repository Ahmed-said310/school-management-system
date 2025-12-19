import { useNavigate } from "react-router-dom";
import Nafigation from "./navigation";
export default function Student(){
    const check = JSON.parse(localStorage.getItem('logged'));
    const navigate = useNavigate()
    if(!check){
        return navigate('/login')
    }
    return(
        <>
        <Nafigation />
        <div className="studentboard">
            
            <h1>hello {check.name} you're best student</h1>
        </div>
        </>
    )
}