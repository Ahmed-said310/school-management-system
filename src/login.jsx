import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import students from "./studentlist"
import Nafigation from "./navigation"
export default function Login(){
    const [name, setname] = useState('')
    const [id, setid] = useState('')
    const [error, seterror] = useState('');
    const [student, setstudent] = useState(students)
    const navigate = useNavigate()
    return(
        <>
        <Nafigation />
        <div className="login">
            
            <div className="error">{error}</div>
            <input type="text" placeholder="name" value={name} onChange={(e) => setname(e.target.value)}/>
            <input type="text" placeholder="id" value={id} onChange={(e) => setid(e.target.value)}/>
            <button onClick={
                function(){
                    if(!name.trim() || !id.trim()){
                        return seterror('enter full form')
                    }
                    const existing = student.find(s => s.name === name || s.id === id);
                    if(!existing){
                        return seterror('username not found')
                    }
                    localStorage.setItem('logged', JSON.stringify(existing))
                    switch(existing.role){
                        case 'admin':
                            navigate('/admin')
                            break
                        case 'student':
                            navigate('/student')
                            break
                        case 'teacher':
                            navigate('/teacher')
                            break
                        default:
                            navigate('/')
                    }
                }
            }>Login</button>
            <p>if you don't have one <Link to='/test'>get here</Link></p>
        </div>
        </>
    )
}