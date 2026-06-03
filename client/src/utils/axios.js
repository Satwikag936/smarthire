import axios from 'axios'

const instance = axios.create({
    baseURL: 'https://smarthire-backend-j6tr.onrender.com/api'
})

export default instance