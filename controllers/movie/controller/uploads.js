import {uploadImage} from '../../../utils/cloudinary.js';
const uploadsAvater = async (req,res,next) =>{
  // for single file
//   const result = await uploadImage(req.file)
//   console.log('result',result)
//   


  //for multiple fole
  
  const files = req.files
  const fileArray = [].flat()
  let result= []
  for(let key in files){
  
   fileArray.push(files[key])
    
   // result = await uploadImage(file)
  }
  console.log('file array: ',fileArray)
  for(let file of fileArray){
    
    const uploaded = await uploadImage(file)
    result.push(uploaded.url)
  }
  console.log(result)
  
  res.send('successfully uploaded')
};
export {uploadsAvater};