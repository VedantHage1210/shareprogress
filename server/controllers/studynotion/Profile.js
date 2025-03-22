const Profile = require('../models/Profile');
const User = require('../../models/User');
const {uploadFileToCloudinary}  = require('../../utils/cloudinaryUploader')

// update Profile
exports.updateProfile = async (req, res) => {
    try { 
        // fetch data 
        const { dateOfBirth = "", about = "", contactNumber, gender } = req.body;
        // get userId
        const userId = req.user.id;
        // validation
        if (!contactNumber || !gender || !userId) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }
        // find profile
        const userDetails = await User.findById(userId).populate('additionalDetails').exec();
        const profileId = userDetails.additionalDetails;
        const profileDetails = await Profile.findById(profileId);

        // update data
        profileDetails.dateOfBirth = dateOfBirth;
        profileDetails.about = about;
        profileDetails.gender = gender;
        profileDetails.contactNumber = contactNumber;
        await profileDetails.save();
        //return response
        return res.status(200).json({
            success: true,
            message: 'Profile Updated Successfully',
            userDetails,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message,
        });
    }
} 

exports.deleteAccount = async (req, res) => {
    try{
        // fetch user id
        const userId = req.user.id;
        const userDetails = await User.findById(userId);
        if(!userDetails) {
            return res.status(404).json({
                success: false,
                message: 'User Not Found!'
            })
        }

        // delete profile
        await Profile.findByIdAndDelete(userDetails.additionalDetails);
        // unenroll from enrolled courses
        await Course.updateMany(
            {enrolledStudents: userId},
            {$pull: {enrolledStudents: userId}}
        );

        // delete user
        await User.findByIdAndDelete(userId);

        // return response
        return res.status(200).json({
            success: true,
            message: 'User Deleted Successfully!'
        })
        
    }catch(err) {
        return res.status(500).json({
            success: false,
            error: err.message,
        });
    }
}


exports.getAllUserDetails = async (req, res) => {

    try {
        //get id
        const id = req.user.id;

        //validation and get user details
        const userDetails = await User.findById(id).populate("additionalDetails").exec();
        //return response
        return res.status(200).json({
            success:true,
            message:'User Data Fetched Successfully',
        });
       
    }
    catch(error) {
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

exports.getEnrolledCourses = async (req, res) => {
    try{
        // get user 
        const user = req.user;
        // get enrolled courses
        const userDetails = await User.findById(user.id).populate('courses').exec();
        if(!userDetails) {
            return res.status(404).json({
                success: false,
                message: 'user not found!',
            });
        }
        const courses = userDetails.courses;
        return res.status(200).json({
            success: true,
            data: courses,
        })
    }catch(error) {
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}

exports.updateDisplayPicture = async (req, res) => {
    try {
      const displayPicture = req.files.displayPicture
      const userId = req.user.id
      const image = await uploadFileToCloudinary(
        displayPicture,
        process.env.FOLDER_NAME,
        1000,
        1000
      )
      const updatedProfile = await User.findByIdAndUpdate(
        { _id: userId },
        { image: image.secure_url },
        { new: true }
      )
      res.send({
        success: true,
        message: `Image Updated successfully`,
        data: updatedProfile,
      })
    } catch (error) {
      return res.status(500).json({
        success: false,
        message: error.message,
      })
    }
};