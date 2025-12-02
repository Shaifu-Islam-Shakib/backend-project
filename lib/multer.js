import multer from 'multer';
import path from 'path'
const folder = './uploads/'
const resolvePath = path.resolve(folder)
const storage = multer.diskStorage({
  destination: (req,file,cb) =>{
    cb(null,resolvePath)
  },
  filename:(req,file,cb) => {
    
    const extension = path.extname(file.originalname)
    const file_name = file.originalname.replace(extension,'').toLowerCase().split(/[\s\.\-_]+/g).join('-')+'-'+Date.now()
    
    cb(null,file_name+extension)
  }
})
const upload = multer({
 // dest: resolvePath,
 storage:storage,
  limts: {
    //fileSize: 1000000
  },
  fileFilter: (req, file, cb) => {
    
    if (file.fieldname === 'avatar') {
      if (file.mimetype === 'image/png' ||
        file.mimetype === 'image/jpg' ||
        file.mimetype === 'image/jpeg') {
        cb(null, true);
      } else {
        cb(new Error("only .jepg .jgp .png are allowed"));
      }
    } else if(file.fieldname === 'doc'){
      if (file.mimetype === 'application/pdf' || file.mimetype === 'application/octet-stream') {
        cb(null, true);
      } else {
        cb(new Error('Only pdf are allowed'));
      }

    } else {
      cb(new Error('there was an unknowm error'));
    }
    
  }
});

export { upload };
