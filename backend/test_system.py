#!/usr/bin/env python3
"""
System Connectivity Test Script
Tests the complete Trinitejob system: Frontend → Backend → MongoDB Atlas
"""

import requests
import json
import time
from datetime import datetime

API_URL = 'http://127.0.0.1:5000/api'

def test_backend_connection():
    """Test if Flask backend is running and connected to MongoDB"""
    print("🔍 Testing Backend Connection...")
    try:
        response = requests.get(f'{API_URL}/test', timeout=5)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Backend connected: {data['message']}")
            return True
        else:
            print(f"❌ Backend returned status {response.status_code}")
            return False
    except requests.exceptions.RequestException as e:
        print(f"❌ Backend connection failed: {e}")
        return False

def test_database_operations():
    """Test database operations (CRUD)"""
    print("\n🔍 Testing Database Operations...")
    
    # Test user registration
    test_user = {
        'email': f'systemtest_{int(time.time())}@example.com',
        'password': 'test123456',
        'fullName': 'System Test User',
        'userType': 'jobseeker',
        'phone': '1234567890',
        'location': 'Test City'
    }
    
    try:
        # Register user
        print("   📝 Testing user registration...")
        response = requests.post(f'{API_URL}/register', 
                               json=test_user,
                               headers={'Content-Type': 'application/json'},
                               timeout=10)
        
        if response.status_code == 200:
            user_data = response.json()
            user_id = user_data['id']
            print(f"   ✅ User registered successfully (ID: {user_id})")
            
            # Test login
            print("   🔐 Testing user login...")
            login_response = requests.post(f'{API_URL}/login',
                                         json={'email': test_user['email'], 'password': test_user['password']},
                                         headers={'Content-Type': 'application/json'},
                                         timeout=10)
            
            if login_response.status_code == 200:
                login_data = login_response.json()
                print(f"   ✅ Login successful for: {login_data['user']['fullName']}")
                
                # Test profile retrieval
                print("   👤 Testing profile retrieval...")
                profile_response = requests.get(f'{API_URL}/users/{user_id}', timeout=5)
                if profile_response.status_code == 200:
                    profile_data = profile_response.json()
                    print(f"   ✅ Profile retrieved: {profile_data['fullName']}")
                    return True
                else:
                    print(f"   ❌ Profile retrieval failed: {profile_response.status_code}")
                    return False
            else:
                print(f"   ❌ Login failed: {login_response.text}")
                return False
        else:
            print(f"   ❌ Registration failed: {response.text}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Database operation failed: {e}")
        return False

def test_jobs_api():
    """Test jobs API endpoints"""
    print("\n🔍 Testing Jobs API...")
    
    try:
        # Get all jobs
        response = requests.get(f'{API_URL}/jobs', timeout=5)
        if response.status_code == 200:
            jobs = response.json()
            print(f"   ✅ Jobs API working - Found {len(jobs)} jobs")
            
            # Test search
            search_response = requests.get(f'{API_URL}/search?q=developer', timeout=5)
            if search_response.status_code == 200:
                search_results = search_response.json()
                print(f"   ✅ Search API working - Found {len(search_results)} results")
                return True
            else:
                print(f"   ❌ Search API failed: {search_response.status_code}")
                return False
        else:
            print(f"   ❌ Jobs API failed: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Jobs API test failed: {e}")
        return False

def test_users_api():
    """Test users API endpoint"""
    print("\n🔍 Testing Users API...")
    
    try:
        response = requests.get(f'{API_URL}/users', timeout=5)
        if response.status_code == 200:
            users = response.json()
            print(f"   ✅ Users API working - Found {len(users)} users")
            return True
        else:
            print(f"   ❌ Users API failed: {response.status_code}")
            return False
            
    except requests.exceptions.RequestException as e:
        print(f"   ❌ Users API test failed: {e}")
        return False

def main():
    """Run all system tests"""
    print("🚀 TRINITEJOB SYSTEM CONNECTIVITY TEST")
    print("=" * 50)
    print(f"Test started at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"Testing API at: {API_URL}")
    print()
    
    tests = [
        ("Backend Connection", test_backend_connection),
        ("Database Operations", test_database_operations),
        ("Jobs API", test_jobs_api),
        ("Users API", test_users_api)
    ]
    
    results = []
    
    for test_name, test_func in tests:
        try:
            result = test_func()
            results.append((test_name, result))
        except Exception as e:
            print(f"❌ {test_name} test crashed: {e}")
            results.append((test_name, False))
    
    # Summary
    print("\n" + "=" * 50)
    print("📊 TEST RESULTS SUMMARY")
    print("=" * 50)
    
    passed = 0
    total = len(results)
    
    for test_name, result in results:
        status = "✅ PASSED" if result else "❌ FAILED"
        print(f"{test_name:.<30} {status}")
        if result:
            passed += 1
    
    print("-" * 50)
    print(f"Total Tests: {total}")
    print(f"Passed: {passed}")
    print(f"Failed: {total - passed}")
    print(f"Success Rate: {(passed/total)*100:.1f}%")
    
    if passed == total:
        print("\n🎉 ALL TESTS PASSED!")
        print("✨ Your Trinitejob system is fully operational!")
        print("🔗 Frontend ↔ Backend ↔ MongoDB Atlas: All connected!")
    else:
        print(f"\n⚠️  {total - passed} test(s) failed.")
        print("Please check the error messages above and fix the issues.")
    
    print(f"\nTest completed at: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")

if __name__ == "__main__":
    main()