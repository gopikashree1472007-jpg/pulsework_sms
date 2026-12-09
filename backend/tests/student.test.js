import request from "supertest";
import app from "../app.js";
// import mongoose from "mongoose";
// import connectDB from "../config/db.js";
// import dotenv from "dotenv";
// dotenv.config();
 
import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js"
beforeAll(async()=>{
    await connectTestDB();
});
beforeEach(async()=>{
    await clearTestDB();
});
afterAll(async()=>{
    await closeTestDB();
});

describe("Student API testing",()=>{
    test("GET students",async()=>{
        const response = await request(app).get("/api/students");

        expect(response.status).toBe(200);
        // expect(response.body.message).toBe("Student API routes");
    });
})
test("POST student" ,async()=>{
    const newStudent = {
        name:"gopika",
        email:"gopika2gmail.com",
        department:"cse",
        age:19,
        password:"gopika",
        imageUrl:"http://example.com/image.jpg",
        imagePublicId:"image231"
    };
    const response = awaitrequest(app)
    .post("/api/students")
    .send(newStudent);

    expect(response.statusCode).toBe(201);
    expect(response.body.message).toBe("Student created successfully");


 });

 test("PUT student" ,async()=>{
    const newStudent = {
        name:"gopika",
        email:"gopika@gmail.com",
        department:"cse",
        age:19,
        password:"gopika",
        imageUrl:"http://example.com/image.jpg",
        imagePublicId:"image231"
    };

    const response = awaitrequest(app)
    .post("/api/students")
    .send(newStudent);

    let studentId=response.body.student._id;
     const updatedStudent = {
        name:"gopi",
        email:"gopi@gmail.com",
        department:"cse",
        age:20,
        password:"gopi",
        imageUrl:"http://example.com/image.jpg",
        imagePublicId:"image231"
    };

    //update app
    const respon = await request(app)
    .put(`/api/students/${studentId}`)
    .send(updatedStudent)

    expect(respon.statusCode).toBe(200);
    


 });



 
 