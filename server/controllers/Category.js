const Category = require('../models/Category');
const Course = require('../models/Course');

// create Category Handler
exports.createCategory = async (req, res) => {
    try{
        // fetch data
        const { name, description } = req.body;
        
        // validate 
        if(!name || !description) {
            return res.status(400).json({
                success: false,
                message: 'All Fields Are Required!',
            })
        }
        
        // create entry in db
        const category = await Category.create({name, description});

        // send response
        return res.status(200).json({
            success: true,
            message: 'Category Created Successfully!',
            category
        })
    }catch(err) {
        return res.status(500).json({
            success: false,
            message: 'Server Error While Creating Category!'
        })
    }
}

// get All Categories Handler
exports.getAllCategories = async (req, res) => {
    try{
        // query to db
        // const categories = await Category.find({});
        const categories = await Category.find({}, {name: true, description: true});

        // return response
        return res.status(200).json({
            success: true,
            message: 'Categories Fetched Successfully!',
            categories,
        })
    }catch(err) {
        return res.status(500).json({
            success: false,
            message: 'Server Error While Getting All Categories!'
        })
    }
}

// categoryPageDetails
exports.categoryPageDetails = async (req, res) => {
    try{
        // get category id
        const {categoryId} = req.body;
        const selectedCategory = await Category.findById(categoryId).populate('courses').exec();
        // validate
        if(!selectedCategory) {
            return res.status(404).json({
                success:false,
                message:'Data Not Found',
            });
        }

        // get courses from different categories
        const differentCategories = await Category.find({_id: {$ne: categoryId},}).populate('courses').exec();

        // get top 10 selling courses by enrolled courses
        const topCourses = await Course.aggregate([
            {
                $addFields: {studentsCount: {$size: "$studentsEnrolled"}}
            },
            {
                $sort: {studentsCount: -1},
            },
            {
                $limit: 10
            }
        ]);

        // return response 
        return res.status(200).json({
            succes: true,
            data: {
                selectedCategory, 
                differentCategories,
                topCourses,
            }
        })
    }catch(error) {
        console.log(error);
        return res.status(500).json({
            success:false,
            message:error.message,
        });
    }
}