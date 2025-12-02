import { v2 as cloudinary } from 'cloudinary'
import fs from 'fs'
cloudinary.config({
  cloud_name: process.env.ClOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY, api_secret: process.env.CLOUDINARY_API_SECRET
});
console.log('executed')
const uploadImage = async (file) => {

  try {
    const result = await cloudinary.uploader.upload(file[0].path, {
      //public_id: file.filename,
      folder: 'images',
      quality: 'auto:good',
      resource_type:'auto'
    });
      
      fs.unlink(file[0].path,(err) =>{
        if (err) {
          console.log(err.message);
          return;
        }
        console.log('File deleted Successfully');
      });
       
       return result
  } catch (error) {
    
    throw new Error('Failed to upload image');
  }
  
};
export {uploadImage};