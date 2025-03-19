const express = require('express');
const { connectDB } = require('./config/database');
const cookieparser = require('cookie-parser');
const { cloudinaryConnect } = require('./config/cloudinary');
const fileupload = require('express-fileupload');

const userRoutes = require('./routes/User');
const profileRoutes = require('./routes/ProfileRoutes');
const courseRotues = require('./routes/Course');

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
app.use('/api/v1/auth', userRoutes);
app.use('/api/v1/course', courseRotues);
app.use('/api/v1/profile', profileRoutes);


app.listen(PORT, () => {
    console.log('Server Successfully Running On PORT: ', PORT);
})