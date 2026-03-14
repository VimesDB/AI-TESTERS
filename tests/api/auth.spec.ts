import { test, expect } from "@playwright/test";

const baseURL = "http://localhost:3000/api/v1";

test.describe("Authentication", () => {
  test("POST /register — successful registration", async ({ request }) => {
    const email = `test${Date.now()}@example.com`;
    const response = await request.post(`${baseURL}/register`, {
      data: {
        email,
        password: "testpass123",
        displayedName: "Test User",
      },
    });
    expect(response.status()).toBe(201);
    const body = await response.json();
    expect(body.success).toBe(true);
  });

  test("POST /register — missing email", async ({ request }) => {
    const response = await request.post(`${baseURL}/register`, {
      data: {
        password: "testpass123",
      },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /register — invalid email", async ({ request }) => {
    const response = await request.post(`${baseURL}/register`, {
      data: {
        email: "invalid",
        password: "testpass123",
      },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /register — missing password", async ({ request }) => {
    const response = await request.post(`${baseURL}/register`, {
      data: {
        email: `test2${Date.now()}@example.com`,
      },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /register — short password", async ({ request }) => {
    const response = await request.post(`${baseURL}/register`, {
      data: {
        email: `test3${Date.now()}@example.com`,
        password: "12",
      },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /register — user already exists", async ({ request }) => {
    const email = `existing${Date.now()}@example.com`;
    await request.post(`${baseURL}/register`, {
      data: {
        email,
        password: "testpass123",
      },
    });
    const response = await request.post(`${baseURL}/register`, {
      data: {
        email,
        password: "testpass123",
      },
    });
    expect(response.status()).toBe(409);
  });

  test("POST /login — successful login", async ({ request }) => {
    const email = `login${Date.now()}@example.com`;
    await request.post(`${baseURL}/register`, {
      data: {
        email,
        password: "testpass123",
      },
    });
    const response = await request.post(`${baseURL}/login`, {
      data: {
        email,
        password: "testpass123",
      },
    });
    expect(response.status()).toBe(200);
    const body = await response.json();
    expect(body.success).toBe(true);
    expect(body.data.token).toBeDefined();
  });

  test("POST /login — invalid credentials", async ({ request }) => {
    const response = await request.post(`${baseURL}/login`, {
      data: {
        email: "nonexistent@example.com",
        password: "wrong",
      },
    });
    expect(response.status()).toBe(401);
  });

  test("POST /login — missing email", async ({ request }) => {
    const response = await request.post(`${baseURL}/login`, {
      data: {
        password: "testpass123",
      },
    });
    expect(response.status()).toBe(400);
  });

  test("POST /login — missing password", async ({ request }) => {
    const response = await request.post(`${baseURL}/login`, {
      data: {
        email: "test@example.com",
      },
    });
    expect(response.status()).toBe(400);
  });
});
