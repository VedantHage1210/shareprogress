const Course = require('../models/Course');
const Category = require('../models/Category');
const User = require('../../models/User');
const { uploadFileToCloudinary } = require('../../utils/cloudinaryUploader');
 
// create course handler function 
exports.createCourse = async (req, res) => {
    try {
        // fetch data
        const { courseName, courseDescription, whatYoutWillLearn, price, category, language } = req.body;

        // fetch thumbnail
        const thumbnail = req.files.thumbnailImage;

        // validate
        if (!courseName || !courseDescription || !whatYoutWillLearn || !price || !category || !language) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Are Required!',
            });
        }

        // fetch instructor
        const instructorId = req.user.id;

        // validate category 
        const categoryDetails = await Category.findById(category);
        if (!categoryDetails) {
            return res.status(404).json({
                success: false,
                message: 'Invalid Category, Not Found!'
            })
        }

        // upload thumbnail to cloudinary
        const thumbnailImage = await uploadFileToCloudinary(thumbnail, process.env.FOLDER_NAME);
        const thumbnailUrl = thumbnailImage.secure_url;

        // create a new course
        const newCourse = await Course.create({
            courseName,
            courseDescription,
            instructor: instructorId,
            whatYoutWillLearn,
            price,
            category,
            thumbnail: thumbnailUrl,
            language,
        });

        // add course in category courses array
        const updatedCategory = await Category.findByIdAndUpdate(
            category,
            {
                $push: {
                    courses: newCourse._id,
                }
            },
            { new: true },
        )

        // add course in instructor courses
        const updatedInstructor = await User.findByIdAndUpdate(
            instructorId,
            {
                $push: {
                    courses: newCourse._id,
                }
            },
            { new: true },
        );

        // sending response
        res.status(200).json({
            success: true,
            message: 'Course Created Successfully!',
        })

    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Crating Course!'
        })
    }
}

// get all courses handler function 
exports.getAllCourses = async (req, res) => {
    try {
        const courses = await Course.find(
            {},
            {
                courseName: true,
                price: true,
                thumbnail: true,
                instructor: true,
                ratingAndReviews: true,
                studentsEnroled: true,
            }
        ).populate('instructor').exec();
        return res.status(200).json({
            success: true,
            message: 'All Courses Fetched Successfully!',
            data: courses,
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Getting All Courses!'
        })
    }
}

// get course details
exports.getCourseDetails = async (req, res) => {
    try {
        // fetch course Id
        const { courseId } = req.body;
        // validate
        if (!courseId) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Are Required!',
            });
        }
        const courseDetails = await Course.findById(courseId)
            .populate({
                path: instructor,
                populate: {
                    path: 'additionalDetails',
                }
            })
            .populate('category')
            .populate('ratingAndReviews')
            .populate({
                path: 'courseContent',
                populate: {
                    path: 'subSection',
                }
            })
            .exec();
        if (!courseDetails) {
            return res.status(404).json({
                success: false,
                message: 'Course Not Found!',
            });
        }
        // in case course found return resonse 

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error While Getting Course Details!'
        })
    }
}