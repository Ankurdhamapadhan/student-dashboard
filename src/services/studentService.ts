import type { Student } from "../types";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export async function fetchStudents(): Promise<Student[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch students");
  }

  const data: Student[] = await response.json();

  return data;
}
