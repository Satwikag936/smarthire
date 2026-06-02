import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from '../utils/axios'

function SignupPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const { login } = useAuth()
    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        try {
            const res = await axios.post('/auth/signup', { name, email, password })
            login(res.data.user, res.data.token)
            navigate('/dashboard')
        } catch (err) {
            setError(err.response?.data?.message || 'Something went wrong')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className='min-h-screen bg-blue-50 flex items-center justify-center'>
            <div className='bg-white p-8 rounded-2xl shadow-lg w-full max-w-md'>

                <h1 className='text-3xl font-bold text-blue-600 text-center mb-2'>SmartHire</h1>
                <p className='text-center text-gray-500 mb-6'>Track your job applications smartly</p>

                <h2 className='text-xl font-semibold text-gray-700 mb-4'>Create Account</h2>

                {error && (
                    <p className='bg-red-50 text-red-500 p-3 rounded-lg mb-4 text-sm'>{error}</p>
                )}

                <form onSubmit={handleSubmit} className='flex flex-col gap-4'>
                    <div>
                        <label className='text-sm font-medium text-gray-600'>Name</label>
                        <input
                            type='text'
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            required
                            placeholder='Enter your name'
                            className='w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400'
                        />
                    </div>

                    <div>
                        <label className='text-sm font-medium text-gray-600'>Email</label>
                        <input
                            type='email'
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            placeholder='Enter your email'
                            className='w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400'
                        />
                    </div>

                    <div>
                        <label className='text-sm font-medium text-gray-600'>Password</label>
                        <input
                            type='password'
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            placeholder='Enter your password'
                            className='w-full border border-gray-300 rounded-lg px-4 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400'
                        />
                    </div>

                    <button
                        type='submit'
                        disabled={loading}
                        className='bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 transition disabled:opacity-50'>
                        {loading ? 'Creating Account...' : 'Signup'}
                    </button>
                </form>

                <p className='text-center text-gray-500 text-sm mt-4'>
                    Already have an account?{' '}
                    <Link to='/login' className='text-blue-600 font-semibold hover:underline'>
                        Login
                    </Link>
                </p>
            </div>
        </div>
    )
}

export default SignupPage