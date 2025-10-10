import requests
import json

# Test direct API calls
def test_api():
    base_url = "http://localhost:5000/api"
    
    # Test connection
    try:
        response = requests.get(f"{base_url}/test")
        print(f"Connection test: {response.status_code}")
        if response.status_code == 200:
            print("Backend is running")
        else:
            print("Backend connection failed")
            return
    except Exception as e:
        print(f"Cannot connect to backend: {e}")
        print("Make sure Flask server is running on port 5000")
        return
    
    # Test registration
    test_user = {
        "email": "directtest@example.com",
        "password": "test123456",
        "fullName": "Direct Test User",
        "userType": "jobseeker"
    }
    
    try:
        response = requests.post(f"{base_url}/register", json=test_user)
        print(f"Registration: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Registration error: {e}")
    
    # Test login
    login_data = {
        "email": "directtest@example.com",
        "password": "test123456"
    }
    
    try:
        response = requests.post(f"{base_url}/login", json=login_data)
        print(f"Login: {response.status_code}")
        print(f"Response: {response.text}")
    except Exception as e:
        print(f"Login error: {e}")

if __name__ == "__main__":
    test_api()