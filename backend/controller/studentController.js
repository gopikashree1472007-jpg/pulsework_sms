import Student from "../model/Student.js";
import bcrypt from "bcryptjs";
import { uploadToCloudinary } from "../utils/uploadToCloudinary.js";
import jwt from "jsonwebtoken";

// GET all students
export const getStudents = async (req, res) => {
  try {
    const students = await Student.find();
    logger.info("All student fetched",{
      studentId:student._id
    })
    res.status(200).json(students);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// POST - Add student
export const addStudent = async (req, res) => {
  try {
    let imageUrl="";
    let imagePublicId="";

    if(req.file){
      const result=await uploadToCloudinary(req.file.buffer);
      imageUrl=result.secure_url;
      imagePublicId=result .public_id;
    }
    const student = await Student.create({
      name: req.body.name,
      email: req.body.email,
      department: req.body.department,
      age: req.body.age,
      password: await bcrypt.hash(req.body.password, 10),
      imageUrl: imageUrl,
      imagePublicId: imagePublicId
    });

    logger.info("Stuent added",{
      studentId:student._id
    })
    if(!student){
      return res.status(400).json({
        message: "Failed to create student"
      });
    }else{
      res.status(201).json(
        {message:"Student created successfully",student:student});
    }
  }catch(err){
    logger.error("Error adding student",{
      error:err.message,
      email:req.body.email
    });
    res.status(500).json({ message: err.message });
  }
};

// GET one student
export const getStudent = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }

    res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// PUT - Update student
export const updateStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!student) {
      return res.status(404).json({
        message: "Student not found"
      });
    }logger.info("All student deleted");
  res.status(200).json(student);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// DELETE student
export const deleteStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({
        message: "Student not founf"
      });
    }
    

    res.status(200).json({
      message: "Deleted successfully"
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
}
  //Register student
    export const registerStudent = async (req, res) => {
  try {
    const hashedPassword=await bcrypt.hash(req.body.password, 10) ;
    //save student to database(MongoDB)
    const student=await Student.create({
      name:req.body.name,
      email:req.body.email,
      department:req.body.department,
      age:req.body.age,
      password:hashedPassword,
      role:"admin"
    });
    res.status(201).json({message:"Registration successful"});
    logger.info("student registered",{
      studentId:student._id
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  } 
}  


//Student Login
export const loginStudent = async (req, res) => {
  try{
    const student= await Student.findOne({
      email:req.body.email
  }).select("+password");

if(!student){
  return res.status(404).json({
    message:"Student not found"
  })
}

const isMatch = await bcrypt.compare(
  req.body.password,
  student.password
);
logger.ifo("Student logged in",{
  studentId:student._id,
  email:student.email
})

if(!isMatch){
  return res.status(401).json({
    message:"Invalid password"
  });
}

//Create JWT token
const token=jwt.sign(
  { id : student._id,
    name: student.name,
    role:student.role
   },
  process.env.JWT_SECRET,
  { expiresIn:"1d"}
);

//Store token in HttpOnly cookie
res.cookie("token",token,{
  httpOnly:true,
  secure: true,
  sameSite:"none",
  maxAge:24*60*60*1000
});

res.json({
  success:true,
  message:"Login Successful"
});
}catch(error){
  console.log("Login error:",error.response?.data);
  alert(error.response?.data?.message || "Login failed")
}
}
//Get Student Profile
export const getProfile = async(req, res) => {
  try{
    const student=await Student.findById(
      req.user.id
    ).select("-password");

    res.json({
      success:true,
      student
    });
  }catch(error){
    res.status(500).json({
      message: error.message
    });

  }
}

//SAVE STUDENT IN MONGO DB
