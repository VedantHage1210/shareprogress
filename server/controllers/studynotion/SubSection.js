const Section = require('../models/Section');
const SubSection = require('../models/SubSection');
const { uploadFileToCloudinary } = require('../../utils/cloudinaryUploader');

// create sub section 
exports.createSubSection = async (req, res) => {
    try {
        // fetch data
        const { sectionId, title, description } = req.body;
        // fetch video
        const videoFile = req.files.videoFile;
        // validate data
        if (!sectionId || !title || !timeDuration || !description || !video) {
            return res.status(400).json({
                success: false,
                message: 'All fields are required',
            });
        }
        // upload video lecture to cloudinary
        const uploadDetails = await uploadFileToCloudinary(videoFile, process.env.FOLDER_NAME);
        const timeDuration = uploadDetails.duration;
        // create entry in db
        const subSection = await SubSection.create({ title, timeDuration, description, videoUrl: uploadDetails.secure_url, })
        // update section that it have new sub section 
        const updatedSection = await Section.findByIdAndUpdate(sectionId, { $push: { subSections: subSection._id } }).populate('subSections').exec();
        // send response
        return res.status(200).json({
            success: true,
            message: 'Sub Section Created Successfully!',
            updatedSection,
        });
    } catch (err) {
        return res.status(500).json({
            success: false,
            message: "Internal Server Error",
            error: err.message,
        })
    }
}


// update sub section 
exports.updateSubSection = async (req, res) => {
    try {
        const { subSectionId, title, description } = req.body;
        // validation
        const subSection = await SubSection.findById(subSectionId);
        if (!subSection) {
            res.status(404).json({
                success: false,
                message: 'Sub section not found',
            })
        }
        if (title != undefined) {
            // update title
            subSection.title = title;
        }
        if (description != undefined) {
            // update description
            subSection.description = description;
        }
        if (req.files && req.files.videoFile !== undefined) {
            const video = req.files.videoFile;
            const uploadDetails = await uploadFileToCloudinary(video, process.env.FOLDER_NAME);
            subSection.videoUrl = uploadDetails.secure_url;
            subSection.timeDuration = uploadDetails.duration;
        }
        await subSection.save();

        return res.status(200).json({
            success: true,
            message: 'Section Updated Successfully!',
        })
    } catch (error) {
        console.error(error)
        return res.status(500).json({
            success: false,
            message: "An error occurred while updating the section",
        })
    }
}

// delete sub section
exports.deleteSubSection = async (req, res) => {
    try {
        // fetch subSection Id
        const { subSectionId, sectionId } = req.body;
        if (!subSectionId || !sectionId) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Are Required!',
            })
        }

        // remove it from Sections subSections array
        await Section.findByIdAndUpdate(
            sectionId,
            { $pull: { subSections: subSectionId } },
            { new: true },
        );

        // delete the subSection
        const subSection = await SubSection.findByIdAndDelete(subSectionId);

        if(!subSection) {
            return res.status(404).json({
                success: false, 
                message: 'SubSection Not Found!',
            })
        }

        // return response
        return res.status(200).json({
            success: true,
            message: 'Sub Section Deleted Successfully!'
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: 'Error Occured While Deleting The Sub Section!',
        })
    }
}