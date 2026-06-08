// src/logger.js

// 1. Paste your freshly generated token string here inside the quotes
export const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaHJ1dGl2ZXJtYTkzNTVAZ21haWwuY29tIiwiZXhwIjoxNzgwOTA0MTc3LCJpYXQiOjE3ODA5MDMyNzcsImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiJhNDIxNTMyNy1iOWYzLTRkNGMtYmI2MS1hMWQ4YzRiZWFkZWYiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJzaHJ1dGkga3VtYXJpIiwic3ViIjoiMjNjNzM3OGMtOTZiNS00YTg5LWJkMmItZjA4ZDlhODJkMzllIn0sImVtYWlsIjoic2hydXRpdmVybWE5MzU1QGdtYWlsLmNvbSIsIm5hbWUiOiJzaHJ1dGkga3VtYXJpIiwicm9sbE5vIjoiMjMwMTQzMDEyMDE1MSIsImFjY2Vzc0NvZGUiOiJueVhRTXUiLCJjbGllbnRJRCI6IjIzYzczNzhjLTk2YjUtNGE4OS1iZDJiLWYwOGQ5YTgyZDM5ZSIsImNsaWVudFNlY3JldCI6InRtZ0VxYUtYZ1VWTUpXa2cifQ.d5aP61FQ8ZcY29Z88CWgwIHJZOCkloB-t0GZ3tAMc48";

export async function sendLog(level, packageName, message) {
  try {
    const response = await fetch("http://4.224.186.213/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + ACCESS_TOKEN
      },
      body: JSON.stringify({
        stack: "frontend",
        level: level,          // "debug" | "info" | "warn" | "error" | "fatal"
        package: packageName,  // "component" | "page" | "api" | "util" | "hook"
        message: message
      })
    });

    if (!response.ok) {
      console.log("Logger verification status check:", response.status);
    }
  } catch (error) {
    console.error("Logger network error:", error);
  }
}