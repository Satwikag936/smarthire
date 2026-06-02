import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import axios from '../utils/axios'

function ApplicationsPage() {
    const [applications, setApplications] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [company, setCompany] = useState('')
    const [role, setRole] = useState('')
    const [salary, setSalary] = useState('')
    const [location, setLocation] = useState('')
    const [jobLink, setJobLink] = useState('')
    const [notes, setNotes] = useState('')
    const [showForm, setShowForm] = useState(false)

    const { token } = useAuth()

    const fetchApplications = async () => {
        try {
            const res = await axios.get('/applications', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setApplications(res.data)
        } catch (err) {
            setError('Failed to fetch applications')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchApplications()
    }, [])

    const handleAddApplication = async (e) => {
        e.preventDefault()
        try {
            await axios.post('/applications',
                { company, role, salary, location, jobLink, notes },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setCompany('')
            setRole('')
            setSalary('')
            setLocation('')
            setJobLink('')
            setNotes('')
            setShowForm(false)
            fetchApplications()
        } catch (err) {
            setError('Failed to add application')
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/applications/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            fetchApplications()
        } catch (err) {
            setError('Failed to delete application')
        }
    }

    const handleStatusChange = async (id, status) => {
        try {
            await axios.put(`/applications/${id}`,
                { status },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            fetchApplications()
        } catch (err) {
            setError('Failed to update status')
        }
    }

    const statusColors = {
        Applied: 'bg-blue-100 text-blue-700',
        Shortlisted: 'bg-yellow-100 text-yellow-700',
        Interview: 'bg-purple-100 text-purple-700',
        Offer: 'bg-green-100 text-green-700',
        Rejected: 'bg-red-100 text-red-700'
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='p-6'>

                <div className='flex justify-between items-center mb-6'>
                    <h1 className='text-2xl font-bold text-gray-800'>My Applications</h1>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className='bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
                        {showForm ? 'Cancel' : '+ Add Application'}
                    </button>
                </div>

                {error && <p className='text-red-500 mb-4'>{error}</p>}

                {showForm && (
                    <form onSubmit={handleAddApplication}
                        className='bg-white rounded-xl shadow p-6 mb-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>
                            Add New Application
                        </h3>
                        <div className='grid grid-cols-2 gap-4'>
                            <input
                                placeholder='Company *'
                                value={company}
                                onChange={(e) => setCompany(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                placeholder='Role *'
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                placeholder='Salary'
                                value={salary}
                                onChange={(e) => setSalary(e.target.value)}
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                placeholder='Location'
                                value={location}
                                onChange={(e) => setLocation(e.target.value)}
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                placeholder='Job Link'
                                value={jobLink}
                                onChange={(e) => setJobLink(e.target.value)}
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                placeholder='Notes'
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                        </div>
                        <button
                            type='submit'
                            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
                            Save Application
                        </button>
                    </form>
                )}

                {loading ? (
                    <p className='text-gray-400'>Loading...</p>
                ) : applications.length === 0 ? (
                    <p className='text-gray-400'>No applications yet. Add your first one!</p>
                ) : (
                    <div className='flex flex-col gap-4'>
                        {applications.map(app => (
                            <div key={app._id}
                                className='bg-white rounded-xl shadow p-5 flex justify-between items-center'>
                                <div>
                                    <h3 className='text-lg font-bold text-gray-800'>{app.company}</h3>
                                    <p className='text-gray-500'>{app.role}</p>
                                    <div className='flex gap-3 mt-1'>
                                        {app.location && <span className='text-sm text-gray-400'>📍 {app.location}</span>}
                                        {app.salary && <span className='text-sm text-gray-400'>💰 {app.salary}</span>}
                                    </div>
                                </div>
                                <div className='flex gap-3 items-center'>
                                    <select
                                        value={app.status}
                                        onChange={(e) => handleStatusChange(app._id, e.target.value)}
                                        className={`px-3 py-1 rounded-full text-sm font-semibold border-0 ${statusColors[app.status]}`}>
                                        <option>Applied</option>
                                        <option>Shortlisted</option>
                                        <option>Interview</option>
                                        <option>Offer</option>
                                        <option>Rejected</option>
                                    </select>
                                    <button
                                        onClick={() => handleDelete(app._id)}
                                        className='bg-red-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-red-600 transition'>
                                        Delete
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ApplicationsPage