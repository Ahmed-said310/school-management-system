import { useNavigate } from "react-router-dom"
import Nafigation from "./navigation"
export default function Notfound(){
    const Navigate = useNavigate()
    return(
        <>
        <Nafigation />
        <div className="notfound">
            
        <h1>you are in rong path</h1>
        <button onClick={() => Navigate('/')}>Home</button>
        </div>
        </>
    )
}