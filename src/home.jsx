import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Nafigation from "./navigation";
export default function Home() {
    const navigate = useNavigate();
    const checked = JSON.parse(localStorage.getItem('logged'));

    useEffect(() => {
        if (checked) {
            switch(checked.role) {
                case 'admin': navigate('/admin'); break;
                case 'student': navigate('/student'); break;
                case 'teacher': navigate('/teacher'); break;
                default: navigate('/');
            }
        }
    }, [checked, navigate]);

    if (!checked) {
        return (
            <>
            <Nafigation />
            <div className="home sms-pro-container">
                
                <h1 className="stagger-item">School Management System Pro</h1>
                <p className="stagger-item">Premium Educational Management Solution</p>
                <button className="login primary stagger-item" onClick={() => navigate('/login')}>Login to System</button>
            
                <div className="stagger-item" style={{
                    position: 'fixed',
                    top: '20%',
                    left: '10%',
                    width: '200px',
                    height: '200px',
                    border: '1px solid rgba(65, 105, 225, 0.1)',
                    borderRadius: '50%',
                    zIndex: -1,
                    animation: 'spin 20s linear infinite'
                }} />
                <div className="stagger-item" style={{
                    position: 'fixed',
                    bottom: '15%',
                    right: '10%',
                    width: '150px',
                    height: '150px',
                    border: '1px solid rgba(255, 215, 0, 0.08)',
                    borderRadius: '30%',
                    zIndex: -1,
                    animation: 'spin 25s linear infinite reverse'
                }} />
            </div>
            </>
        );
    }

    return null;
}