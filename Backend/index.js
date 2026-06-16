const express = require('express');
const mongoose = require('mongoose')

const cors = require('cors') // CORS for cross-origin requests
const dotenv = require('dotenv') // load .env early
const path = require('path')
const dns = require('dns')

// prefer reliable public DNS
dns.setServers(["1.1.1.1", "8.8.8.8"])

// load .env from this backend folder explicitly (works even if process cwd differs)
dotenv.config({ path: path.join(__dirname, '.env') })

console.log('Backend __dirname:', __dirname)
console.log('Loaded ENV from:', path.join(__dirname, '.env'))
console.log('SECRET_KEY present:', !!process.env.SECRET_KEY)
console.log('DATABASE_STRING present:', !!process.env.DATABASE_STRING)

const DonorRoute = require('./Routes/DonorRoute')
const AdminRoute = require('./Routes/AdminRoute')

const app = express();
const PORT = process.env.PORT || 4000;

app.use(express.json()) // for parsing application/json
app.use(cors())

app.use('/donor', DonorRoute)
app.use('/admin', AdminRoute)

const http = require('http')
const { Server } = require('socket.io')

const server = http.createServer(app)
const io = new Server(server, { cors: { origin: '*' } })
app.set('io', io)

io.on('connection', async (socket) => {
    console.log('Socket connected:', socket.id)
    try {
        const Donor = require('./Models/Donor')
        const registeredDonors = await Donor.countDocuments()
        const activeDonors = await Donor.countDocuments({ isActive: true })
        const availableDonors = await Donor.countDocuments({ isAvailable: true })
        const agg = await Donor.aggregate([{ $group: { _id: null, total: { $sum: '$donationsThisYear' } } }])
        const livesSavedThisYear = agg && agg[0] ? agg[0].total : 0
        socket.emit('stats', { registeredDonors, activeDonors, availableDonors, livesSavedThisYear })
    } catch (e) { console.error('Error computing stats for socket connection:', e.message) }
})

// Connect to MongoDB with explicit error handling
const uri = process.env.DATABASE_STRING
if (!uri) {
    console.error('DATABASE_STRING is not set in .env. Please set your MongoDB connection string.');
    process.exit(1);
}

mongoose.connect(uri)
    .then(() => {
        console.log('Connected to the Blood Bank Database')
        server.listen(PORT, () => {
            console.log(`Backend Server is running on port ${PORT}`)
        })
    })
    .catch((err) => {
        console.error('Failed to connect to MongoDB:', err.message)
        process.exit(1)
    })

app.get('/', (req, res) => {
        res.send('This is the backend server for the Blood Bank Management System')
})

