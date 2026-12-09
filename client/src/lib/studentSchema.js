import {z} from "zod";

const clean=(text)=>text.replace(/[<>]/g,"");

const studentSchema=z.object({
    name:z.coerce.string().min(4,"Name should be atleast 4 characters")
    .max(20,"Name should be atmost 20 characters").trim()
    .regex(/^[a-zA-Z\s]+$/, "Name should only contain letters and spaces").transform(clean),
    email:z.coerce.string().email("Invalid email address").trim().transform(clean),
    age:z.coerce.number().min(18,"Age should be atleast 18").max(60,"Age should be atmost 60"),

    course:z.enum(["CSE","IT","ECE","EEE"],{message:"Select a course",

    }),

});

export default studentSchema;