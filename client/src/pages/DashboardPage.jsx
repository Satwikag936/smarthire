import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import axios from '../utils/axios'
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'

function DashboardPage() {
    const [applications, setApplications] = useState([])
    const [reminders, setReminders] = useState([])
    const [loading, setLoading] = useState(true)

    const { token, user } = useAuth()

    const fetchData = async () => {
        try {
            const [appsRes, remindersRes] = await Promise.all([
                axios.get('/applications', { headers: { Authorization: `Bearer ${token}` } }),
                axios.get('/reminders', { headers: { Authorization: `Bearer ${token}` } })
            ])
            setApplications(appsRes.data)
            setReminders(remindersRes.data)
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const statusCounts = {
        Applied: applications.filter(a => a.status === 'Applied').length,
        Shortlisted: applications.filter(a => a.status === 'Shortlisted').length,
        Interview: applications.filter(a => a.status === 'Interview').length,
        Offer: applications.filter(a => a.status === 'Offer').length,
        Rejected: applications.filter(a => a.status === 'Rejected').length,
    }

    const chartData = Object.keys(statusCounts).map(key => ({
        name: key,
        value: statusCounts[key]
    })).filter(item => item.value > 0)

    const COLORS = ['#2563eb', '#f59e0b', '#8b5cf6', '#22c55e', '#ef4444']

    const todayReminders = reminders.filter(r => {
        const today = new Date().toDateString()
        const reminderDate = new Date(r.remindOn).toDateString()
        return today === reminderDate && !r.isCompleted
    })

    if (loading) return (
        <div>
            <Navbar />
            <p className='p-6 text-gray-500'>Loading...</p>
        </div>
    )

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='p-6'>

                <h1 className='text-2xl font-bold text-gray-800 mb-6'>
                    Welcome back, {user?.name}! 👋
                </h1>

                {/* Stats Cards */}
                <div className='grid grid-cols-4 gap-4 mb-6'>
                    <div className='bg-blue-600 text-white p-5 rounded-xl text-center shadow'>
                        <h2 className='text-3xl font-bold'>{applications.length}</h2>
                        <p className='mt-1 text-blue-100'>Total Applications</p>
                    </div>
                    <div className='bg-purple-600 text-white p-5 rounded-xl text-center shadow'>
                        <h2 className='text-3xl font-bold'>{statusCounts.Interview}</h2>
                        <p className='mt-1 text-purple-100'>Interviews</p>
                    </div>
                    <div className='bg-green-500 text-white p-5 rounded-xl text-center shadow'>
                        <h2 className='text-3xl font-bold'>{statusCounts.Offer}</h2>
                        <p className='mt-1 text-green-100'>Offers</p>
                    </div>
                    <div className='bg-red-500 text-white p-5 rounded-xl text-center shadow'>
                        <h2 className='text-3xl font-bold'>{statusCounts.Rejected}</h2>
                        <p className='mt-1 text-red-100'>Rejected</p>
                    </div>
                </div>

                {/* Chart and Reminders */}
                <div className='grid grid-cols-2 gap-6'>

                    {/* Pie Chart */}
                    <div className='bg-white rounded-xl shadow p-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>
                            Applications by Status
                        </h3>
                        {chartData.length === 0 ? (
                            <p className='text-gray-400'>No applications yet.</p>
                        ) : (
                            <ResponsiveContainer width='100%' height={300}>
                                <PieChart>
                                    <Pie
                                        data={chartData}
                                        cx='50%'
                                        cy='50%'
                                        outerRadius={100}
                                        dataKey='value'
                                        label={({ name, value }) => `${name}: ${value}`}
                                    >
                                        {chartData.map((entry, index) => (
                                            <Cell key={index} fill={COLORS[index % COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip />
                                    <Legend />
                                </PieChart>
                            </ResponsiveContainer>
                        )}
                    </div>

                    {/* Today's Reminders */}
                    <div className='bg-white rounded-xl shadow p-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>
                            Today's Reminders 🔔
                        </h3>
                        {todayReminders.length === 0 ? (
                            <p className='text-gray-400'>No reminders for today. You're all clear!</p>
                        ) : (
                            todayReminders.map(reminder => (
                                <div key={reminder._id}
                                    className='bg-yellow-50 border border-yellow-300 rounded-lg p-3 mb-3'>
                                    <p className='text-gray-700'>{reminder.message}</p>
                                </div>
                            ))
                        )}
                    </div>

                </div>
            </div>
        </div>
    )
}

export default DashboardPage