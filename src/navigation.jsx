import { useNavigate } from "react-router-dom"
export default function Nafigation(){
    const navigate = useNavigate()
    return(
        <div className="navigatio">
        <h2 onClick={() => navigate('/')}>school management system</h2>
        <p>this is a simple management system</p>
        </div>
    )
}