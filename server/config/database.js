const mongoose = require('mongoose');

exports.connectDB = async () => {
    await mongoose.connect(process.env.DATABASE_URL, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
    })
    .then(() => {
        console.log('DB Connected Successfully!');
    })
    .catch((err) => {
        console.log('Error while connecting to DB: ', err);
        process.exit(1);
    });
}