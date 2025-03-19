const { cloudinary } = require("../config/cloudinary");

exports.uploadFileToCloudinary = async (file, folder, height, quality) => {
    const options = {
        folder,
        resource_type: 'auto',
    };
    if(height) {
        options.height = height;
    }
    if(quality) {
        options.quality = quality;
    }
    options.use_filename = true;
    options.unique_filename = false;
    options.overwrite = true;

    return await cloudinary.uploader.upload(file.tempFilePath, options);
}