const Section = require('../models/Section');
const Course = require('../models/Course');
const { default: mongoose } = require('mongoose');

// create section 
exports.createSection = async (req, res) => {
    try {
        // fetch data
        const { sectionName, courseId } = req.body;

        // validate
        if (!sectionName || !courseId) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Required!',
            });
        }

        // create entry in db
        const section = await Section.create({ sectionName });

        // update course that it have new section
        const updatedCourseDetails = await Course.findByIdAndUpdate(
            courseId,
            {
                $push: {
                    courseContent: section,
                }
            },
            { new: true },
        ).populate(courseContent);

        // send response
        return res.status(200).json({
            success: true,
            message: 'Section Created Successfully!',
            updatedCourseDetails,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Creating Section!',
            error: err.message,
        });
    }
}

// update section 
exports.updateSection = async (req, res) => {
    try {
        // fetching data
        const { sectionName, sectionId } = req.body;

        // validate
        if (!sectionName || !sectionId) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Required!',
            });
        }

        // update data
        const section = await Section.findByIdAndUpdate(sectionId, { $set: { sectionName } }, { new: true });

        // return res
        return res.status(200).json({
            success: true,
            message: 'Section Updated Successfully',
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Updating Section!',
            error: err.message,
        });
    }
}

// delete section 
exports.deleteSection = async (req, res) => {
    try {
        // get id from params
        let { sectionId } = req.params;

        // validate
        if (!sectionId) {
            return res.status(400).json({
                success: false,
                message: 'Section Id Required To Delete Section!',
            });
        }

        // Check if sectionId is a valid ObjectId before conversion
        if (!mongoose.Types.ObjectId.isValid(sectionId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Section Id Format!',
            }); 
        }

        // before deleting remove section from course courseContent
        // const sectionObjectId = mongoose.Types.ObjectId(sectionId);
        // console.log('Type of Section Object Id: ', sectionObjectId);
        const course = await Course.findOne({ courseContent: { $in: [sectionId] } });

        if (!course) {
            return res.status(400).json({
                success: false,
                message: 'Invalid Section Id',
            })
        }

        course.courseContent = course.courseContent.filter((section) => section.toString() !== sectionId.toString());
        await course.save();

        // delete section
        await Section.findByIdAndDelete(sectionId);

        // return response
        return res.status(200).json({
            success: true,
            message: 'Section Deleted Successfully!',
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: 'Error While Deleting Section!',
            error: err.message,
        });
    }
}