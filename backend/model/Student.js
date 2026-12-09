import mongoose from "mongoose";

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
        lowercase: true
    },
    department: {
        type: String,
        required: true,
        trim: true
    },
    age: {
        type: Number,
        required: true,
        min: 18,
        max: 50
    },
    imageUrl:{
        type:String,
        default:""
    },
    imagePublicId:{
        type:String,
        default:""
    },
    password: {
        type: String,
        required: true,
        minlength: 6
    },
    role : {
        type:String,
        enum:["admin","student"],
        default:"student"
    }
});
const Student = mongoose.model("Student", studentSchema);
export default Student;


