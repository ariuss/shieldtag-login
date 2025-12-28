#!/usr/bin/env node

/* Usage: npm run test:check-profile -- "YOUR ACCESS TOKEN" */ 
fetch('http://localhost:8000/api/profile', {
  method: 'GET',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${process.argv[2]}`,
  },
})
.then(response => response.json())
.then(data => {
  console.log('Success:', data);
})
.catch(error => {
  console.error('Error:', error);
});
