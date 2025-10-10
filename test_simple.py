import requests

# Test the exact same request the frontend is making
url = "http://localhost:5000/api/register"
data = {
    "email": "test@example.com",
    "password": "test123456",
    "fullName": "Test User",
    "userType": "jobseeker"
}

try:
    response = requests.post(url, json=data, headers={'Content-Type': 'application/json'})
    print(f"Status: {response.status_code}")
    print(f"Response: {response.text}")
except Exception as e:
    print(f"Error: {e}")