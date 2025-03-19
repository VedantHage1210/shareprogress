const nodemailer = require('nodemailer');

// const createTransporter = () => {
//     try{
//         return nodemailer.createTransport({
//             host: process.env.MAIL_HOST,
//             auth: {
//                 user: process.env.MAIL_USER,
//                 pass: process.env.MAIL_PASS,
//             },
//         });
//     }catch(err) {
//         console.log('Error While Creating Transporter: ', err);
//         throw err;
//     }
// }


// const sendMail = async (to, subject, html) => {
//     try{
//         console.log('To: ', to);
//         let transporter = createTransporter();

//         const mailOptions = {
//             from: '"Parth - Developer" <parthmagar789@gmail.com>',
//             to,
//             subject,
//             html: `${html}`,
//         }
//         const info = await transporter.sendMail(mailOptions);
//         return info;
//     }catch(err) {
//         console.log('Error While Sending Email: ', err);
//     }
// }

const sendMail = async (email, title, body) => {
    try{
            let transporter = nodemailer.createTransport({
                host:process.env.MAIL_HOST,
                auth:{
                    user: process.env.MAIL_USER,
                    pass: process.env.MAIL_PASS,
                }
            })


            let info = await transporter.sendMail({
                from: 'codexpertise99@gmail.com',
                to:`${email}`,
                subject: `${title}`,
                html: `${body}`,
            })
            return info;
    }
    catch(error) {
        console.log(error.message);
    }
}

module.exports = sendMail;