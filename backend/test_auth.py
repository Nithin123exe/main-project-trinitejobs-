import requests
import json

BASE_URL = "http://localhost:5000/api"

def test_registration():
    print("Testing user registration...")
    
    # Test data
    test_user = {
        "email": "testuser@example.com",
        "password": "testpass123",
        "fullName": "Test User",
        "userType": "jobseeker",
        "phone": "1234567890",
        "location": "Test City"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/register", json=test_user)
        print(f"Registration response: {response.status_code}")
        print(f"Response data: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Registration error: {e}")
        return False

def test_login():
    print("Testing user login...")
    
    login_data = {
        "email": "testuser@example.com",
        "password": "testpass123"
    }
    
    try:
        response = requests.post(f"{BASE_URL}/login", json=login_data)
        print(f"Login response: {response.status_code}")
        print(f"Response data: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Login error: {e}")
        return False

def test_connection():
    print("Testing API connection...")
    try:
        response = requests.get(f"{BASE_URL}/test")
        print(f"Connection test: {response.status_code}")
        print(f"Response: {response.json()}")
        return response.status_code == 200
    except Exception as e:
        print(f"Connection error: {e}")
        return False

if __name__ == "__main__":
    print("Starting authentication tests...")
    print("Make sure Flask server is running on localhost:5000")
    print("-" * 50)
    
    # Test connection first
    if test_connection():
        print("✓ API connection successful")
    else:
        print("✗ API connection failed")
        exit(1)
    
    # Test registration
    if test_registration():
        print("✓ Registration successful")
    else:
        print("✗ Registration failed")
    
    # Test login
    if test_login():
        print("✓ Login successful")
    else:
        print("✗ Login failed")
    
    print("-" * 50)
    print("Tests completed!")