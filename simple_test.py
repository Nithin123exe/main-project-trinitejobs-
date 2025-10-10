import requests

API_BASE = 'http://127.0.0.1:5000/api'

# Test server
try:
    response = requests.get(f'{API_BASE}/test', timeout=5)
    print(f"Server status: {response.status_code}")
    print(f"Server response: {response.text}")
except Exception as e:
    print(f"Server failed: {e}")
    exit(1)

# Create user
try:
    user_data = {
        'email': 'akash@gmail.com',
        'password': 'password123',
        'userType': 'employer',
        'fullName': 'Akash Kumar',
        'companyName': 'Test Company'
    }
    
    response = requests.post(f'{API_BASE}/register', json=user_data, timeout=5)
    print(f"Register status: {response.status_code}")
    print(f"Register response: {response.text}")
except Exception as e:
    print(f"Register failed: {e}")

# Test login
try:
    login_data = {
        'email': 'akash@gmail.com',
        'password': 'password123'
    }
    
    response = requests.post(f'{API_BASE}/login', json=login_data, timeout=5)
    print(f"Login status: {response.status_code}")
    print(f"Login response: {response.text}")
except Exception as e:
    print(f"Login failed: {e}")