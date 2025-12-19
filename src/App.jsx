import Home from './home'
import Dashboard from './dashboard'
import Login from './login'
import Admin from './admin'
import Searchuser from './searh'
import Student from './student'
import Teacher from './teacher'
import Notfound from './notfound'
import { Routes, Route } from 'react-router-dom'
import Test from './test'
export default function App() {
    return (
        <div>
            <Routes>
                <Route path='/' element={<Home />} />
                <Route path='/dashboard' element={<Dashboard />} />
                <Route path='/login' element={<Login />} />
                <Route path='/admin' element={<Admin />} />
                <Route path='/search' element={<Searchuser />} />
                <Route path='/student' element={<Student />} />
                <Route path='/teacher' element={<Teacher />} />
                <Route path='/test' element={<Test />}/>
                <Route path='*' element={<Notfound />}/>
            </Routes>
        </div>
    )
}