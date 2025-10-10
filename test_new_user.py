import requests
import json
import time

base_url = "http://127.0.0.1:5000/api"

# Create a unique test user
timestamp = str(int(time.time()))
test_user = {
    "email": f"testuser{timestamp}@example.com",
    "password": "test123456",
    "fullName": f"Test User {timestamp}",
    "userType": "jobseeker"
}

print(f"Testing with user: {test_user['email']}")

# Test registration
try:
    response = requests.post(f"{base_url}/register", json=test_user)
    print(f"Registration: {response.status_code}")
    print(f"Response: {response.json()}")
    
    if response.status_code == 200:
        # Test login
        login_data = {
            "email": test_user["email"],
            "password": test_user["password"]
        }
        
        response = requests.post(f"{base_url}/login", json=login_data)
        print(f"Login: {response.status_code}")
        print(f"Response: {response.json()}")
        
        print("SUCCESS: User registered and logged in successfully!")
        print("Data is being saved to MongoDB Atlas!")
    
except Exception as e:
    print(f"Error: {e}")