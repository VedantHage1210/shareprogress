const express = require('express');
const { connectDB } = require('./config/database');
const cookieparser = require('cookie-parser');
const { cloudinaryConnect } = require('./config/cloudinary');
const fileupload = require('express-fileupload');
const authRoutes = require('./routes/authRoutes');
const goalRoutes = require('./routes/goalRoutes');

const cors = require('cors');


const app = express();
require('dotenv').config();

const PORT = process.env.PORT || 4000;

// adding middlewares
app.use(express.json());
app.use(fileupload(
    {
        useTempFiles: true,
        tempFileDir: '/tmp/'
    }
));
app.use(cookieparser());
app.use(
    cors({
        origin: 'http://localhost:3000',
        credentials: true,
    })
)

// connecting to DB, cloudinary
connectDB();
cloudinaryConnect();

// rotues
app.use('/api/auth', authRoutes);
app.use('/api/tasks', require('./routes/tasksRoutes'));
app.use('/api/goals', require('./routes/goalRoutes'));
// app.use('/api/focus', require('./routes/focusRoutes'));
// app.use('/api/analytics', require('./routes/analyticsRoutes'));
// app.use('/api/calendar', require('./routes/calendarRoutes'));
// app.use('/api/overview', require('./routes/overviewRoutes'));

app.get('/', (req, res) => {
    return res.json({
        success: true,
        message: "Your Server is running up...",
    });
})


app.listen(PORT, () => {
    console.log('Server Successfully Running On PORT: ', PORT);
})