
import request from "supertest";
import jwt from "jsonwebtoken";

import app from "../app.js";
import User from "../models/User.js";
import Task from "../models/Task.js";

// Generate test authentication cookie
const getCookie = (user) => {
  const token = jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET
  );

  return `token=${token}`;
};

// Create test users
const createTestUser = async (role = "Member") => {
  return await User.create({
    name: "Test User",
    email: `${role.toLowerCase()}@test.com`,
    password: "password123",
    role,
  });
};

describe("Authentication Tests", () => {
  test("should register a new user", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({
        name: "Test User",
        email: "test@example.com",
        password: "password123",
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.email).toBe("test@example.com");
  });

  test("should reject registration with missing fields", async () => {
    const response = await request(app)
      .post("/api/users/register")
      .send({ name: "Test User" });

    expect(response.statusCode).toBe(400);
    expect(response.body.success).toBe(false);
  });

  test("should reject duplicate email registration", async () => {
    const userData = {
      name: "Test User",
      email: "duplicate@example.com",
      password: "password123",
    };

    await request(app).post("/api/users/register").send(userData);

    const response = await request(app)
      .post("/api/users/register")
      .send(userData);

    expect(response.statusCode).toBe(409);
  });

  test("should login with valid credentials", async () => {
    await request(app).post("/api/users/register").send({
      name: "Login User",
      email: "login@example.com",
      password: "password123",
    });

    const response = await request(app)
      .post("/api/users/login")
      .send({
        email: "login@example.com",
        password: "password123",
      });

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Login successful");
    expect(response.headers["set-cookie"]).toBeDefined();
  });

  test("should reject invalid login credentials", async () => {
    const response = await request(app)
      .post("/api/users/login")
      .send({
        email: "wrong@example.com",
        password: "wrongpassword",
      });

    expect(response.statusCode).toBe(401);
  });

  test("should logout successfully", async () => {
    const response = await request(app)
      .post("/api/users/logout");

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Logout successful");
  });
});

describe("User CRUD Tests", () => {
  test("should create a user without returning password", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "CRUD User",
        email: "crud@example.com",
        password: "password123",
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.data.password).toBeUndefined();
  });

  test("should get all users", async () => {
    await User.create({
      name: "User One",
      email: "one@example.com",
      password: "password123",
    });

    const response = await request(app).get("/api/users");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.length).toBe(1);
  });

  test("should update a user", async () => {
    const user = await createTestUser();

    const response = await request(app)
      .put(`/api/users/${user._id}`)
      .send({ name: "Updated User" });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.name).toBe("Updated User");
  });

  test("should delete a user", async () => {
    const user = await createTestUser();

    const response = await request(app)
      .delete(`/api/users/${user._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("User deleted successfully");
  });
});

describe("Task CRUD and Permission Tests", () => {
  test("should reject task access without authentication", async () => {
    const response = await request(app).get("/api/tasks");

    expect(response.statusCode).toBe(401);
  });

  test("Admin should create a task", async () => {
    const admin = await createTestUser("Admin");

    const response = await request(app)
      .post("/api/tasks")
      .set("Cookie", getCookie(admin))
      .send({
        title: "Test Task",
        description: "Testing task creation",
      });

    expect(response.statusCode).toBe(201);
    expect(response.body.data.title).toBe("Test Task");
  });

  test("Member should not create a task", async () => {
    const member = await createTestUser("Member");

    const response = await request(app)
      .post("/api/tasks")
      .set("Cookie", getCookie(member))
      .send({ title: "Member Task" });

    expect(response.statusCode).toBe(403);
  });

  test("Admin should update and delete a task", async () => {
    const admin = await createTestUser("Admin");

    const created = await request(app)
      .post("/api/tasks")
      .set("Cookie", getCookie(admin))
      .send({ title: "Original Task" });

    const taskId = created.body.data._id;

    const updated = await request(app)
      .put(`/api/tasks/${taskId}`)
      .set("Cookie", getCookie(admin))
      .send({ title: "Updated Task" });

    expect(updated.statusCode).toBe(200);
    expect(updated.body.data.title).toBe("Updated Task");

    const deleted = await request(app)
      .delete(`/api/tasks/${taskId}`)
      .set("Cookie", getCookie(admin));

    expect(deleted.statusCode).toBe(200);
  });

  test("Member should update only the status of an assigned task", async () => {
    const member = await createTestUser("Member");

    const task = await Task.create({
      title: "Member Task",
      assignedTo: member._id,
    });

    const response = await request(app)
      .put(`/api/tasks/${task._id}`)
      .set("Cookie", getCookie(member))
      .send({ status: "Completed" });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.status).toBe("Completed");
  });

  test("Member should not update task title", async () => {
    const member = await createTestUser("Member");

    const task = await Task.create({
      title: "Original Task",
      assignedTo: member._id,
    });

    const response = await request(app)
      .put(`/api/tasks/${task._id}`)
      .set("Cookie", getCookie(member))
      .send({
        title: "Changed Task",
        status: "Completed",
      });

    expect(response.statusCode).toBe(403);
  });
});

describe("Event CRUD Tests", () => {
  const eventData = {
    eventName: "Technical Fest",
    category: "Technical",
    date: "2027-01-15",
    venue: "College Auditorium",
    email: "organizer@example.com",
    participants: 100,
    description: "College technical event",
  };

  test("should create an event", async () => {
    const response = await request(app)
      .post("/api/events")
      .send(eventData);

    expect(response.statusCode).toBe(201);
    expect(response.body.data.eventName).toBe("Technical Fest");
  });

  test("should get all events", async () => {
    await request(app).post("/api/events").send(eventData);

    const response = await request(app).get("/api/events");

    expect(response.statusCode).toBe(200);
    expect(response.body.data.length).toBe(1);
  });

  test("should update an event", async () => {
    const created = await request(app)
      .post("/api/events")
      .send(eventData);

    const response = await request(app)
      .put(`/api/events/${created.body.data._id}`)
      .send({ eventName: "Updated Fest" });

    expect(response.statusCode).toBe(200);
    expect(response.body.data.eventName).toBe("Updated Fest");
  });

  test("should delete an event", async () => {
    const created = await request(app)
      .post("/api/events")
      .send(eventData);

    const response = await request(app)
      .delete(`/api/events/${created.body.data._id}`);

    expect(response.statusCode).toBe(200);
    expect(response.body.message).toBe("Event deleted successfully");
  });
});
