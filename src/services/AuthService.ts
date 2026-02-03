// @/services/AuthService.ts
const API_URL = "/api/users"; // This points to app/api/users/route.ts

export async function registerUser(userData: any) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) throw new Error("Registration failed");
  return response.json();
}

export async function loginUser(credentials: any) {
  const response = await fetch(
    `${API_URL}?email=${credentials.email}&password=${credentials.password}`,
  );

  if (!response.ok) throw new Error("Invalid login");
  return response.json();
}
