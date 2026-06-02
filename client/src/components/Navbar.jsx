import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
    const { user, logout } = useAuth()
    const navigate = useNavigate()

    const handleLogout = () => {
        logout()
        navigate('/login')
    }

    return (
        <nav className='bg-blue-600 text-white px-8 py-4 flex justify-between items-center shadow-md'>
            <h2 className='text-2xl font-bold tracking-wide'>SmartHire</h2>

            <div className='flex gap-6 items-center'>
                <Link to='/dashboard' className='hover:text-blue-200 transition'>Dashboard</Link>
                <Link to='/applications' className='hover:text-blue-200 transition'>Applications</Link>
                <Link to='/reminders' className='hover:text-blue-200 transition'>Reminders</Link>
                <Link to='/resumes' className='hover:text-blue-200 transition'>Resumes</Link>

                <span className='text-blue-200 text-sm'>Hi, {user?.name}</span>

                <button
                    onClick={handleLogout}
                    className='bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold hover:bg-blue-50 transition'>
                    Logout
                </button>
            </div>
        </nav>
    )
}

export default Navbar