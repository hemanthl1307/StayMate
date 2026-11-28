const cloudinary = require("../config/cloudConfig");

const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        cloudinary.uploader.upload_stream(
            {
                folder: "StayMate",
                resource_type: "image"
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }
                resolve(result);
            }
        ).end(buffer);
    });
};

module.exports = uploadToCloudinary;