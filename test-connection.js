// Simple test to check API connection
fetch('http://localhost:5000/api/test')
  .then(response => response.json())
  .then(data => console.log('API Test Success:', data))
  .catch(error => console.error('API Test Failed:', error));