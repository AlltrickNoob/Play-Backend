import {v2 as cloudinary} from 'cloudinary'
import fs from 'fs'

cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
})

const uploadOnCloudinary = async (localFilePath) => {
    try {
        if (!localFilePath) return null
        // upload the file on cloudinary
        const response = await cloudinary.uploader.upload(localFilePath, {
            resource_type: 'auto'
        })
        fs.unlinkSync(localFilePath)
        return response;
    } catch (error) {
        fs.unlinkSync(localFilePath)
        return null;
    }
}
 
const deleteFromCloudinary = async(imageUrl) => {
    try {
        if(!imageUrl) return null;

        const parts = imageUrl.split("/");
        const fileNameWithExt = parts.pop();
        const publicId = fileNameWithExt.split(".")[0];

        const response = await cloudinary.uploader.destroy(publicId);
        return response;
    } catch (error) {
        console.log("Error while deleting from cloudinary: ", error)
        return null;
    }
}

export { uploadOnCloudinary, deleteFromCloudinary }