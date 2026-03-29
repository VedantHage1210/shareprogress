// This Handler is basically to handle 4 things 1)send otp 2)signin 3)login 4)update password
const User = require('../models/User');
const OTP = require('../models/OTP');
const Profile = require('../models/Profile'); 
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const generateOTP = (length = 6) => {
    return crypto.randomInt(10 ** (length - 1), 10 ** (length)).toString();
}

// send OTP
exports.sendOTP = async (req, res) => {
    try {
        // fetching email
        const { email } = req.body;

        // validation
        if (!email) {
            return res.status(400).json({
                success: false,
                message: 'Email Is Required!'
            })
        }

        // checking is this user already exist
        const existingUser = await User.findOne({ email });

        // if user already exist, then return a response
        if (existingUser) {
            return res.status(401).json({
                success: false,
                message: 'User Already Registered!'
            })
        }

        // generate otp
        const otp = generateOTP();
        console.log('OTP Generated: ', otp);

        const otpPayload = { email, otp };

        // create an entry for OTP 
        const otpBody = await OTP.create(otpPayload);

        // return successful response
        res.status(200).json({
            success: true,
            message: 'OTP Sent Successfuly!',
            otp,
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            messsage: `Error While Sending OTP: ${err}`,
        })
    }
};

// signup

exports.signup = async (req, res) => {
    try {;
        // data fetch from body
        const {
            firstName,
            lastName,
            email,
            password,
            confirmPassword,
            accountType,
            otp
        } = req.body;

        // validating 
        if (!firstName || !lastName || !email || !password || !confirmPassword
            || !otp) {
            return res.status(403).json({
                success: false,
                message: "All fields are required",
            })
        }

        // matching both passwords
        if (password !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: 'Password and ConfirmPassword Value does not match, please try again',
            });
        }

        // checking is this user already exist
        const existingUser = await User.findOne({ email });

        // if user already exist, then return a response
        if (existingUser) {
            return res.status(401).json({
                success: false,
                message: 'User Already Registered!'
            })
        }
        // find most recent otp to compare with user provided otp 
        const recentOtp = await OTP.findOne({ email }).sort({ createdAt: -1 }).limit(1);
        console.log('Recent OTP: ', recentOtp);

        // checking is this otp valid or not
        if (!recentOtp) {
            return res.status(400).json({
                success: false,
                message: 'OTP Not Found!'
            })
        } else if (recentOtp.otp.toString() !== otp.toString()) {
            return res.status(400).json({
                success: false,
                message: 'Invalid OTP!'
            });
        }

        // It means Otp verified
        console.log('I am here');
        // Hash Password
        const hashedPassword = await bcrypt.hash(password, 10);
        console.log('I am here 2');
        // create entry in DB
        const profile = await Profile.create({
            gender: null,
            dateOfBirth: null,
            aboutDetails: null,
            contactNumber: null
        });
        console.log('I am here 2.5');
        console.log(firstName, lastName, email, hashedPassword, accountType);
        const user = await User.create({
            firstName, 
            lastName,
            email, 
            password: hashedPassword,
            accountType,
            additionalDetails: profile._id,
            courses: [],
            image: `https://api.dicebear.com/5.x/initials/svg?seed=${firstName} ${lastName}`,
        })
        console.log('I am here 3');
        return res.status(200).json({
            success: true,
            message: 'User is registered Successfully!',
            user,
        })
    } catch (err) {
        console.log('Error in signup controller: ', err.message);
        res.status(500).json({
            success: false,
            message: 'Internal Server Error While Signing Up'
        })
    }
}

// Login
exports.login = async (req, res) => {
    try {
        // get data from req body
        const { email, password } = req.body;
        console.log('Password: ', password);

        // validating data
        if(!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Required'
            })
        }

        // check password length 
        if(password.length < 8) {
            return res.status(400).json({
                success: false,
                message: 'Password Length Must Be Atleast 8!',
            })
        }

        // is this user really exist??
        const existingUser = await User.findOne({ email });
        if (!existingUser) {
            return res.status(401).json({
                success: false,
                message: 'User Not Registered, Firstly Sign Up!'
            })
        }

        // check passowrd
        
        if(await bcrypt.compare(password, existingUser.password)) {
            // password matched 
            // generate token
            const payload = {
                email: existingUser.email,
                id: existingUser._id,
                accountType: existingUser.accountType,
            }
            const token = jwt.sign(payload, process.env.JWT_SECRET, {
                expiresIn: '2h',
            });

            existingUser.token = token;
            existingUser.password = undefined;

            // create a cookie and send response
            const options = {
                expires: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
                httpOnly: true,
            }
            return res.status(200).cookie("token", token, options).json({
                success: true,
                token,
                user: existingUser,
                message: 'User Logged In Successfully',
            })
        }else {
            res.status(401).json({
                success: false,
                message: 'Invalid Password!'
            })
        }
    } catch (err) {
        res.status(500).json({
            success: false,
            message: 'Internal Server Error While Logging In'
        })
    }
}

// Chnage Password
exports.changePassword = async (req, res) => {
    // get data from req body
    const { oldPassword, newPassword, confirmPassword } = req.body;

    // get email from req
    const email = req.user.email;
    if(!email) {
        return res.status(400).json({
            success: false,
            message: 'Email Required', 
        })
    }

    // validating
    if(!oldPassword || !newPassword || !confirmPassword) {
        res.status(400).json({
            success: false,
            message: 'All Fields Required', 
        })
    }

    // checking both pass
    if(newPassword !== confirmPassword) {
        res.status(400).json({
            success: false,
            message: 'Password Not Matched!', 
        })
    }

    // verify old password
    const user = await User.findOne({email});
    if(!await bcrypt.compare(oldPassword, user.password)) {
        res.status(400).json({
            success: false,
            message: 'Invalid Old Password',
        })
    }

    // password matched so update pw in DB and send mail
    // firstly hash new password
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    const updatedUser = await User.findByIdAndUpdate(
        user._id, 
        {$set: {password: hashedPassword}}, 
        {new: true});


    res.status(200).json({
        success: true,
        message: 'Password Updated Successfully!',
    })
}
 
exports.validateToken = async (req, res) => {
    return res.status(200).json({
        success: true,
        user: req.user,
    })
}