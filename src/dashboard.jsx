import { useState } from "react"
import students from "./studentlist";
import Nafigation from "./navigation";
export default function App(){
    const [name, setname] = useState('');
    const [id, setId] = useState('');
    const [_class, setclass] = useState('');
    const [role, setrole] = useState('')
    const [student, setstudent] = useState(JSON.parse(localStorage.getItem('data')) || students);
    
    return(
        <>
        < Nafigation/>
        <div className="students">
            
            <input type="text" placeholder="name" onChange={(e) => setname(e.target.value)} value={name}/>
            <input type="text" placeholder="id" onChange={(e) => setId(e.target.value)} value={id}/>
            <input type="text" placeholder="class" onChange={(e) => setclass(e.target.value)} value={_class}/>
            <input type="text" placeholder="role" onChange={(e) => setrole(e.target.value)} value={role}/>
            <button onClick={
                function(){
                    if(!name.trim() || !_class.trim() || !id.trim() || !role.trim()){
                        return;
                    }
                    const obj = {name: name, class: _class, id: id, role: role}

                    setstudent([obj, ...student])
                    localStorage.setItem('data', JSON.stringify(student))
                }
            }>Create student</button>
            <h5>Number of users: <b>{student.length}</b></h5>
    
        </div>
        </>
    )
}