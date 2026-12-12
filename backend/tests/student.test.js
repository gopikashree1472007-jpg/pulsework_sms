import request from "supertest";
import app from "../app.js";
import {
    connectTestDB,
    clearTestDB,
    closeTestDB
} from "./setup.js";

// Connect to test database
beforeAll(async () => {
    await connectTestDB();
}, 30000);

// Clear test collections before every test
beforeEach(async () => {
    await clearTestDB();
});

// Disconnect after all tests
afterAll(async () => {
    await closeTestDB();
}, 30000);

// Student test data
const newStudent = {
    name: "mano",
    email: "mano@gmail.com",
    department: "CSE",
    age: 22,
    password: "password123",
    imageUrl: "http://example.com/image.jpg",
    imagePublicId: "image123"
};

describe("Student API Testing", () => {

    // TEST 1: GET Students
    test("GET students", async () => {

        const response = await request(app)
            .get("/api/students");

        expect(response.statusCode).toBe(200);
    });

    // TEST 2: POST Student
    test("POST student", async () => {

        const response = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(response.statusCode).toBe(201);

        expect(response.body.message)
            .toBe("Student created successfully");

        expect(response.body.student).toBeDefined();
    });

    // TEST 3: PUT Student
    test("PUT student", async () => {

        // Create student first
        const createResponse = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        expect(studentId).toBeDefined();

        // Updated student details
        const updatedStudent = {
            name: "suba",
            email: "suba@gmail.com",
            department: "CSE",
            age: 22,
            password: "password123",
            imageUrl: "http://example.com/image.jpg",
            imagePublicId: "image123"
        };

        // Update student
        const response = await request(app)
            .put(`/api/students/${studentId}`)
            .send(updatedStudent);

        expect(response.statusCode).toBe(200);
    });

    // TEST 4: DELETE Student
    test("DELETE student", async () => {

        // Create student first
        const createResponse = await request(app)
            .post("/api/students")
            .send(newStudent);

        expect(createResponse.statusCode).toBe(201);

        const studentId = createResponse.body.student._id;

        expect(studentId).toBeDefined();

        // Delete student
        const response = await request(app)
            .delete(`/api/students/${studentId}`);

        expect(response.statusCode).toBe(200);
    });

});