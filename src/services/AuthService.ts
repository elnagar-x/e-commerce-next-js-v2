import { userType } from "@/Types";

const USER_URL = "http://localhost:4000/users";

export async function registerUser(userData: userType) {
  const response = await fetch(USER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(userData),
  });

  if (!response.ok) {
    throw new Error("Registration failed");
  }

  return response.json();
}
