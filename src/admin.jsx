import { useNavigate } from "react-router-dom";
import students from "./studentlist";
import { useState } from "react";
import Nafigation from "./navigation";
export default function Admin() {
    const navigate = useNavigate()
    const [student, setstudent] = useState(students);
    const teachers = student.filter(i => i.role === 'teacher');
    const admin = student.filter(i => i.role === 'admin');
    const student_s = student.filter(i => i.role === 'student');
    return (
        <div>
            <Nafigation />
            <div className="numberofteachers">
                <div className="stats-grid">
                    <div className="stat-box"><h3>Teachers</h3> <h2>{teachers.length}</h2></div>
                    <div className="stat-box"><h3>Admins</h3> <h2>{admin.length}</h2></div>
                    <div className="stat-box"><h3>Students</h3> <h2>{student_s.length}</h2></div>
                </div>
            </div>
            <div style={{textAlign: 'center'}}>
            <button onClick={() => navigate('/dashboard')}>Add user</button>
            <button onClick={() => navigate('/search')}>search user</button>
            </div>
        </div>
    )
}