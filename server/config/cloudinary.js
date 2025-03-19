const cloudinary = require('cloudinary').v2;

const cloudinaryConnect = () => {
    try{
        cloudinary.config({
            cloud_name: process.env.CLOUD_NAME,
                api_key: process.env.API_KEY,
                api_secret: process.env.API_SECRET
        });
        console.log('Connected to Cloudinary Successfully!');
    }catch(err) {
        console.log('Error While Connecting To Cloudinary: ', err);
    }
}

module.exports = { cloudinaryConnect, cloudinary }