import requests
import json
from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

def test_mongodb():
    print("Testing MongoDB Connection...")
    try:
        MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")
        client = MongoClient(MONGO_URI, serverSelectionTimeoutMS=5000)
        client.admin.command('ping')
        print("[OK] MongoDB Atlas connected successfully")
        
        db = client.jobportal
        test_doc = {"test": "connection"}
        result = db.test_collection.insert_one(test_doc)
        print(f"[OK] Insert test successful: {result.inserted_id}")
        
        db.test_collection.delete_one({"_id": result.inserted_id})
        print("[OK] MongoDB test completed")
        return True
    except Exception as e:
        print(f"[ERROR] MongoDB failed: {e}")
        return False

def test_flask():
    print("\nTesting Flask Server...")
    try:
        response = requests.get("http://localhost:5000/api/test", timeout=5)
        print(f"[OK] Flask server responding: {response.status_code}")
        print(f"Response: {response.json()}")
        return True
    except requests.exceptions.ConnectionError:
        print("[ERROR] Flask server not running")
        return False
    except Exception as e:
        print(f"[ERROR] Flask error: {e}")
        return False

def test_endpoints():
    print("\nTesting API Endpoints...")
    
    # Test company profile
    try:
        test_data = {"companyName": "Test Company", "industry": "Tech"}
        response = requests.post("http://localhost:5000/api/company-profile", json=test_data, timeout=5)
        print(f"[OK] Company profile endpoint: {response.status_code}")
        if response.status_code != 200:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"[ERROR] Company profile failed: {e}")
    
    # Test jobs
    try:
        test_job = {"title": "Test Job", "company": "Test Co"}
        response = requests.post("http://localhost:5000/api/jobs", json=test_job, timeout=5)
        print(f"[OK] Jobs endpoint: {response.status_code}")
        if response.status_code != 200:
            print(f"Error: {response.text}")
    except Exception as e:
        print(f"[ERROR] Jobs endpoint failed: {e}")

if __name__ == "__main__":
    print("BACKEND CONNECTION TEST")
    print("=" * 30)
    
    mongo_ok = test_mongodb()
    flask_ok = test_flask()
    
    if flask_ok:
        test_endpoints()
    
    print("\n" + "=" * 30)
    print("RESULTS:")
    print(f"MongoDB: {'WORKING' if mongo_ok else 'FAILED'}")
    print(f"Flask: {'WORKING' if flask_ok else 'FAILED'}")