import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import { useAuth } from '../context/AuthContext'
import axios from '../utils/axios'

function ResumesPage() {
    const [resumes, setResumes] = useState([])
    const [loading, setLoading] = useState(true)
    const [label, setLabel] = useState('')
    const [fileUrl, setFileUrl] = useState('')
    const [fileName, setFileName] = useState('')
    const [showForm, setShowForm] = useState(false)
    const [error, setError] = useState('')

    const { token } = useAuth()

    const fetchResumes = async () => {
        try {
            const res = await axios.get('/resumes', {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            setResumes(res.data)
        } catch (err) {
            setError('Failed to fetch resumes')
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchResumes()
    }, [])

    const handleAddResume = async (e) => {
        e.preventDefault()

        try {
            await axios.post(
                '/resumes',
                { label, fileUrl, fileName },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            )

            setLabel('')
            setFileUrl('')
            setFileName('')
            setShowForm(false)

            fetchResumes()
        } catch (err) {
            setError('Failed to add resume')
        }
    }

    const handleDelete = async (id) => {
        try {
            await axios.delete(`/resumes/${id}`, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            })

            fetchResumes()
        } catch (err) {
            setError('Failed to delete resume')
        }
    }

    return (
        <div className='min-h-screen bg-gray-50'>
            <Navbar />

            <div className='p-6'>

                <div className='flex justify-between items-center mb-6'>
                    <h1 className='text-2xl font-bold text-gray-800'>
                        My Resumes
                    </h1>

                    <button
                        onClick={() => setShowForm(!showForm)}
                        className='bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'
                    >
                        {showForm ? 'Cancel' : '+ Add Resume'}
                    </button>
                </div>

                {error && (
                    <p className='text-red-500 mb-4'>
                        {error}
                    </p>
                )}

                {showForm && (
                    <form
                        onSubmit={handleAddResume}
                        className='bg-white rounded-xl shadow p-6 mb-6'
                    >
                        <h3 className='text-lg font-semibold text-gray-700 mb-4'>
                            Add Resume
                        </h3>

                        <div className='flex flex-col gap-4'>
                            <input
                                type='text'
                                placeholder='Label (e.g. Frontend Resume) *'
                                value={label}
                                onChange={(e) => setLabel(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />

                            <input
                                type='url'
                                placeholder='File URL (Google Drive / Dropbox link) *'
                                value={fileUrl}
                                onChange={(e) => setFileUrl(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />

                            <input
                                type='text'
                                placeholder='File Name (e.g. rahul_resume.pdf) *'
                                value={fileName}
                                onChange={(e) => setFileName(e.target.value)}
                                required
                                className='border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400'
                            />
                        </div>

                        <button
                            type='submit'
                            className='mt-4 bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition'
                        >
                            Save Resume
                        </button>
                    </form>
                )}

                {loading ? (
                    <p className='text-gray-400'>Loading...</p>
                ) : resumes.length === 0 ? (
                    <p className='text-gray-400'>
                        No resumes yet. Add your first one!
                    </p>
                ) : (
                    <div className='flex flex-col gap-4'>
                        {resumes.map((resume) => (
                            <div
                                key={resume._id}
                                className='bg-white rounded-xl shadow p-5 flex justify-between items-center'
                            >
                                <div>
                                    <h3 className='text-lg font-bold text-gray-800'>
                                        {resume.label}
                                    </h3>

                                    <p className='text-sm text-gray-400 mt-1'>
                                        📄 {resume.fileName}
                                    </p>
                                </div>

                                <div className='flex gap-3'>
                                    <a
                                        href={resume.fileUrl}
                                        target='_blank'
                                        rel='noreferrer'
                                        className='bg-blue-600 text-white px-4 py-1 rounded-lg text-sm hover:bg-blue-700 transition'
                                    >
                                        View
                                    </a>

                                    <button
                                        onClick={() => handleDelete(resume._id)}
                                        className='bg-red-500 text-white px-4 py-1 rounded-lg text-sm hover:bg-red-600 transition'
                                    >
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

export default ResumesPage