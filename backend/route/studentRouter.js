import express from 'express';
import { getStudents,
    addStudent,
    getStudent,
    updateStudent,
    deleteStudent } from '../controller/studentController.js';
import validateSchema from '../middleware/validateSchema.js';
import upload from '../middleware/upload.js';
import { registerStudent,loginStudent } from '../controller/studentController.js';
import authMiddleware from '../middleware/authMiddleware.js';
import { getProfile } from '../controller/studentController.js';
import roleMiddleware from '../middleware/roleMiddleware.js';

const router = express.Router();

// router.get('/', getStudents);
// router.post('/',upload.single("file"), validateSchema, addStudent);
router.post("/register",registerStudent);

router.post("/login",loginStudent);

router.get("/profile", authMiddleware, getProfile);





// router.post("/upload", upload.single("file"), (req, res) => {
//     if(!req.file){
//         return res.status(400).json({message: "No file uploaded"});
//     }else{
//         return res.status(200).json({message: "File uploaded successfully", filePath: req.file.path});
//     }
// });

 router.post( 
    '/',
    authMiddleware,
    roleMiddleware("admin"), 
    addStudent
);

router.get('/',
    authMiddleware,
    roleMiddleware("admin","student"),
    getStudents
);
router.get('/:id', getStudent);
router.put('/:id',
    authMiddleware,
    roleMiddleware("admin"), 
    updateStudent);

router.delete('/:id',
    authMiddleware,
    roleMiddleware("admin"), 
    deleteStudent);
export default router;
