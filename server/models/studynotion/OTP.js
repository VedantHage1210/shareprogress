const mongoose = require('mongoose');
const sendMail = require('../../utils/mailSender');
const emailTemplate = require("../../mail/templates/emailVerificationTemplate");

const OTPSchema = new mongoose.Schema({
    email: {
        type: String, 
        require: true,
        trim: true,
    },
    otp: {
        type: Number, 
        require: true
    },
    createdAt: {
        type: Date,
        default: Date.now(),
        expires: 5*60*1000
    }
});

const sendVeificationEmail = async (email, otp) => {
    try{
        const mailResponse = await sendMail(email, 'Verfication Email From Team Ignition', emailTemplate(otp));
        console.log('Email Sent Successfully');
    }catch(err) {
        console.log('Error occured while sending otp via mails: ', err);
    }
}

OTPSchema.pre('save', async function (next) {
    // only send if new document is created
    if(this.isNew) {
        await sendVeificationEmail(this.email, this.otp);
    }
    next();
})

module.exports = mongoose.model("OTP", OTPSchema);