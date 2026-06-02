import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import axios from '../utils/axios'

function RemindersPage() {
    const [reminders, setReminders] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [remindOn, setRemindOn] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [error, setError] = useState('')

    const { token } = useAuth()

    const fetchReminders = async () => {
        try {
            const res = await axios.get('/reminders', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setReminders(res.data)
        } catch (err) {
            setError('Failed to fetch reminders')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchReminders()
    }, [])

    const handleAddReminder = async (e) => {
        e.preventDefault()
        try {
            await axios.post('/reminders',
                { message, remindOn },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            setMessage('')
            setRemindOn('')
            setShowForm(false)
            fetchReminders()
        } catch (err) {
            setError('Failed to add reminder')
        }
    }

    const handleComplete = async (id) => {
        try {
            await axios.put(`/reminders/${id}`,
                { isCompleted: true },
                { headers: { Authorization: `Bearer ${token}` } }
            )
            fetchReminders()
        } catch (err) {
            setError('Failed to update reminder')
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/reminders/${id}`, {
                headers: { Authorization: `Bearer ${token}` }
            })
            fetchReminders()
        } catch (err) {
            setError('Failed to delete reminder')
        }
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />
            <div className='p-6'>

                <div className='flex justify-between items-center mb-6'>
                    <h1 className='text-2xl font-bold text-gray-800'>My Reminders</h1>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className='bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
                        {showForm ? 'Cancel' : '+ Add Reminder'}
                    </button>
                </div>

                {error && <p className='text-red-500 mb-4'>{error}</p>}

                {showForm && (
                    <form onSubmit={handleAddReminder}
                        className='bg-white rounded-xl shadow p-6 mb-6'>
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>
                            Add New Reminder
                        </h3>
                        <div className='flex flex-col gap-4'>
                            <input
                                placeholder='Reminder message *'
                                value={message}
                                onChange={(e) => setMessage(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                            <input
                                type='date'
                                value={remindOn}
                                onChange={(e) => setRemindOn(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                        </div>
                        <button
                            type='submit'
                            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'>
                            Save Reminder
                        </button>
                    </form>
                )}

                {loading ? (
                    <p className='text-gray-400'>Loading...</p>
                ) : reminders.length === 0 ? (
                    <p className='text-gray-400'>No reminders yet. Add your first one!</p>
                ) : (
                    <div className='flex flex-col gap-4'>
                        {reminders.map(reminder => (
                            <div key={reminder._id}
                                className={`bg-white rounded-xl shadow p-5 flex justify-between items-center ${reminder.isCompleted ? 'opacity-60' : ''}`}>
                                <div>
                                    <h3 className={`text-lg font-semibold ${reminder.isCompleted ? 'line-through text-gray-400' : 'text-gray-800'}`}>
                                        {reminder.message}
                                    </h3>
                                    <p className='text-sm text-gray-400 mt-1'>
                                        🗓 {new Date(reminder.remindOn).toLocaleDateString()}
                                    </p>
                                    {reminder.application && (
                                        <p className='text-sm text-blue-500 mt-1'>
                                            {reminder.application.company} — {reminder.application.role}
                                        </p>
                                    )}
                                </div>
                                <div className='flex gap-3'>
                                    {!reminder.isCompleted && (
                                        <button
                                            onClick={() => handleComplete(reminder._id)}
                                            className='bg-green-500 text-white px-3 py-1 rounded-lg text-sm hover:bg-green-600 transition'>
                                            ✓ Done
                                        </button>
                                    )}
                                    {reminder.isCompleted && (
                                        <span className='bg-green-100 text-green-600 px-3 py-1 rounded-lg text-sm font-semibold'>
                                            Completed
                                        </span>
                                    )}
                                    <button
                                        onClick={() => handleDelete(reminder._id)}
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

export default RemindersPage