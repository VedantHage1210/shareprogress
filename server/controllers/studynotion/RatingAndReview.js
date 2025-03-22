const RatingAndReview = require('../models/RatingAndReview');
const Course = require('../models/Course');
const { default: mongoose } = require('mongoose');

exports.createRating = async (req, res) => {
    try{
        // fetch data
        const {rating, review, course} = req.body;
        // validate
        if(!rating || !review || !course) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Required!'
            })
        }
        // fetch user
        const user = req.user;

        // check that user is enrolled in course or not
        const isEnrolled = await Course.exists({_id: course.id, studentsEnrolled: {$in: [user.id]}});
        if(!isEnrolled) {
            return res.status(400).json({
                success: false,
                message: 'First Buy Course, Then Review!',
            })
        }

        // check if user already reviewed on course
        const isRated = await RatingAndReview.exists({course: course._id, user: user.id});
        if(isRated) {
            return res.status.json({
                success: false,
                message: 'Alread Reviewed!',
            })
        }

        // create rating 
        const ratingDetails = await RatingAndReview.create({rating, review, course, user});
        
        // update course that it have new rating
        // fetch course
        const updatedCourseDetails = await Course.findByIdAndUpdate(
            course._id,
            {
                $push: {
                    ratingAndReviews: ratingDetails._id
                }
            },
            {new: true}
        );
        console.log('updated course details: ', updatedCourseDetails);

        // return response
        return res.status(200).json({
            success: true,
            message: 'Rating & Review Created Successfully!',
            ratingDetails
        })
        
    }catch(error) {
        return res.status(500).json({
            success: false,
            message: 'Error While Creating Rating!'
        })
    }
}

// getAverageRating
exports.getAverageRating = async (req, res) => {
    try{
        // get course id
        const courseId = req.body.courseId;

        // calculate avg rating
        const result = await RatingAndReview.aggregate([
            {
                $match: {
                    course: new mongoose.Types.ObjectId(courseId),
                },
            },
            {
                $group: {
                    _id: null,
                    averageRating: {$avg: "$rating"},
                }
            }
        ]);
        if(result.length > 0) {
            return res.status(200).json({
                success: true,
                message: 'Average Rating Calculated Successfully!',
                averageRating: result[0].averageRating,
            })
        }

        // if no rating/review exist 
        return res.status(200).json({
            success: true,
            message: 'Average rating is 0, no ratins given till now',
            averageRating: 0,
        })
    }catch(error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}

// getAllRatingAndReview 
exports.getAllRatings = async (req, res) => {
    try{
        const allReviews = await RatingAndReview.find({})
                                    .populate({
                                        path: user,
                                        select: "firstName lastName email image",
                                    })
                                    .populate({
                                        path: 'course',
                                        select: 'courseName',
                                    })
                                    .exec();
        return res.status(200).json({
            success: true,
            message: 'All rewviews fetched successfully!',
            data: allReviews,
        })
    }catch(error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        })
    }
}