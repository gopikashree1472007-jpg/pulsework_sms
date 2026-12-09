import path from "path";
import multer from "multer";
// const storage = multer.diskStorage({
//     destination: "uploads/",
//     filename: (req, file, cb) => {
//         cb(null, Date.now() + "-" + file.originalname);
//     }
// });

const storage = multer.memoryStorage();

const fileFilter = (req, file, cb) => {
    const allowed = [".jpeg", ".jpg", ".png"];
    if (allowed.includes(path.extname(file.originalname).toLowerCase())) {
        cb(null, true);
    } else {
        cb(new Error("Invalid file type"), false);
    }
};

const upload = multer({
    storage:storage,
    fileFilter:fileFilter,
    limits: {fileSize: 1024 * 1024 * 5} //5MB limit
});

export default upload;