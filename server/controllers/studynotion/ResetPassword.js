const User = require('../../models/User');
const sendMail = require('../../utils/mailSender');
const bcrypt = require('bcrypt');



// This handler is baically for resetting password which is used in forot password functionality

// resetPasswordToken
exports.resetPasswordToken = async (req, res) => {
    try{
        // fetch details
        const email = req.body.email;

        if(!email) {
            return res.status(401).json({
                success: false,
                message: 'Email Required!'
            })
        }
        // check user for this email
        const user = await User.findOne({email});
        if(!user) {
            return res.status(401).json({
                success: false,
                message: 'User Not Registered, First Register!'
            })
        }

        // it means user exist so generate token
        const urlToken = crypto.randomUUID();
        // update user by adding urlToken and resetPasswordExpires
        const updatedUser = await User.findByIdAndUpdate(user._id,
            {
                urlToken,
                resetPasswordExpires: new Date(Date.now() + 5 * 60 * 1000),
            },
            {new: true},
        );

        // create url 
        const url = `http://localhost:3000/update-password/${urlToken}`
        // send mail containing the url 
        await sendMail(user.email, 'Password Reset Link', `Reset Link: ${url}`);

        // return response
        return res.status(200).json({
            success: true,
            message: 'Email sent successfully, place check email and change pwd!',
            urlToken
        });

    }catch(err) {
        return res.status(500).json({
            success: false,
            message: 'Error Occured While Generatng Reset Password Token!'
        })
    }
}


// reset password
exports.resetPassword = async (req, res) => {
    try{
        const {password, confirmPassword, token} = req.body;
        // validation 
        if(password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Password not matching!'
            })
        }
        // get user from db by token
        const user = await User.findOne({urlToken: token});
        if(!user) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Token!'
            });
        }

        // checking is token expired or not
        if(user.resetPasswordExpires < Date.now()) {
            return res.status(400).json({
                success: false,
                message: 'Token Expired, Try Again Resetting Password!'
            });
        }

        // it means token is valid
        // hash pwd
        const hashedPassword = await bcrypt.hash(password, 10);

        // password update
        const updatedUser = await User.findByIdAndUpdate(
            user._id,
            {password: hashedPassword},
            {new: true},
        );

        // return response
        return res.status(200).json({
            success: true,
            message: 'Password Reset Succesfully!',
            hashedPassword,
        });
    }catch(err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Resetting The Password!'
        })
    }
}