import requests
import json

API_BASE = 'http://127.0.0.1:5000/api'

# Test server connection
try:
    response = requests.get(f'{API_BASE}/test', timeout=5)
    print(f"Server status: {response.status_code}")
    print(f"Server response: {response.text}")
    if response.status_code == 200:
        try:
            data = response.json()
            print(f"Server test OK: {data}")
        except:
            print("Server responded but not with JSON")
except Exception as e:
    print(f"Server connection failed: {e}")
    exit(1)

# Create test user
try:
    user_data = {
        'email': 'akash@gmail.com',
        'password': 'password123',
        'userType': 'employer',
        'fullName': 'Akash Kumar',
        'companyName': 'Test Company'
    }
    
    response = requests.post(f'{API_BASE}/register', json=user_data, timeout=5)
    if response.status_code == 200:
        print(f"✅ User created: {response.json()}")
    else:
        print(f"⚠️ User creation: {response.json()}")
except Exception as e:
    print(f"❌ User creation failed: {e}")

# Test login
try:
    login_data = {
        'email': 'akash@gmail.com',
        'password': 'password123'
    }
    
    response = requests.post(f'{API_BASE}/login', json=login_data, timeout=5)
    if response.status_code == 200:
        print(f"✅ Login successful: {response.json()}")
    else:
        print(f"❌ Login failed: {response.json()}")
except Exception as e:
    print(f"❌ Login error: {e}")