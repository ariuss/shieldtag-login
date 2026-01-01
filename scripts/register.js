#!/usr/bin/env node

fetch("http://localhost:8000/api/auth/register", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    name: "User",
    email: "user@example.com",
    password: "Passw0rd"
  })
})
  .then(response => response.json())
  .then(data => {
    console.log("Response:", data);
  })
  .catch(error => {
    console.error("Error:", error);
  });
