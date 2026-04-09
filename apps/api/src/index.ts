import express from "express"
import cors from "cors"
import cookieParser from 'cookie-parser'


const app = express()

app.use(express.json())
app.use(cors({
    origin: "http://localhost:3000",
    credentials: true
}))

app.use(cookieParser())
app.use('/api/admin', require('./routes/admin.routes'))
app.use('/api/about', require('./routes/about.routes'))
app.use('/api/auth', require('./routes/auth.routes'))
app.use('/api/infromation', require('./routes/infromation.routes'))
app.use('/api/input', require('./routes/input.routes'))
app.use('/api/headline', require('./routes/headline.routes'))
app.use('/api/message', require('./routes/Message.routes'))
app.use('/api/skill', require('./routes/skill.routes'))
app.use('/api/project', require('./routes/project.routes'))
app.get("/", (req, res) => {
    res.json({ message: "API running successfully" })

})
const PORT = 5000
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})