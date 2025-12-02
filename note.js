/*
1) single file upload : upload.single(file name(input er name er value ta))
2) multiple  file upload : upload.array(file name)
3) multiple field: upload.fields([
{name:'input er name er value',maxCount: kotota file upload korte chai}
])
4) handle form data: upload.none()
*/
// limit the file size : limits{
//   fileSize:1000000
// }
// fileFilter:check file type

// { fileSize: 1000000 },
//   fileFilter: (req, file, cb) => {
//     if (!file.originalname.match(/\.(jpg|jpeg|png|gif)$/)) {