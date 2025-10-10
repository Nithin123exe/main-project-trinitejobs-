#!/usr/bin/env python3
import requests
import json
from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

def test_mongodb_connection():
    """Test MongoDB Atlas connection"""
    print("=" * 50)
    print("TESTING MONGODB CONNECTION")
    print("=" * 50)
    
    try:
        MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")
        print(f"Connection URI: {MONGO_URI}")
        
        client = MongoClient(
            MONGO_URI,
            serverSelectionTimeoutMS=5000,
            connectTimeoutMS=5000,
            socketTimeoutMS=5000
        )
        
        # Test connection
        client.admin.command('ping')
        print("✅ MongoDB Atlas connection: SUCCESS")
        
        # Test database access
        db = client.jobportal
        collections = db.list_collection_names()
        print(f"✅ Database access: SUCCESS")
        print(f"📋 Collections found: {collections}")
        
        # Test insert
        test_doc = {"test": "connection_test", "timestamp": "2025-01-27"}
        result = db.test_collection.insert_one(test_doc)
        print(f"✅ Insert test: SUCCESS (ID: {result.inserted_id})")
        
        # Clean up test document
        db.test_collection.delete_one({"_id": result.inserted_id})
        print("🧹 Cleanup: SUCCESS")
        
        return True
        
    except Exception as e:
        print(f"❌ MongoDB connection failed: {e}")
        return False

def test_flask_server():
    """Test Flask server endpoints"""
    print("\n" + "=" * 50)
    print("TESTING FLASK SERVER")
    print("=" * 50)
    
    base_url = "http://localhost:5000"
    
    # Test basic connection
    try:
        response = requests.get(f"{base_url}/api/test", timeout=5)
        print(f"✅ Flask server running: {response.status_code}")
        print(f"📝 Response: {response.json()}")
    except requests.exceptions.ConnectionError:
        print("❌ Flask server not running or not accessible")
        return False
    except Exception as e:
        print(f"❌ Flask server error: {e}")
        return False
    
    # Test company profile endpoint
    try:
        test_company = {
            "companyName": "Test Company",
            "industry": "Software",
            "location": "Test City"
        }
        
        response = requests.post(
            f"{base_url}/api/company-profile",
            json=test_company,
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        print(f"✅ Company profile endpoint: {response.status_code}")
        if response.status_code == 200:
            print(f"📝 Response: {response.json()}")
        else:
            print(f"❌ Error response: {response.text}")
            
    except Exception as e:
        print(f"❌ Company profile endpoint error: {e}")
    
    # Test jobs endpoint
    try:
        test_job = {
            "title": "Test Job",
            "company": "Test Company",
            "location": "Remote"
        }
        
        response = requests.post(
            f"{base_url}/api/jobs",
            json=test_job,
            headers={"Content-Type": "application/json"},
            timeout=5
        )
        
        print(f"✅ Jobs endpoint: {response.status_code}")
        if response.status_code == 200:
            print(f"📝 Response: {response.json()}")
        else:
            print(f"❌ Error response: {response.text}")
            
    except Exception as e:
        print(f"❌ Jobs endpoint error: {e}")
    
    return True

if __name__ == "__main__":
    print("🔍 BACKEND & DATABASE CONNECTION TEST")
    print("=" * 50)
    
    # Test MongoDB first
    mongo_ok = test_mongodb_connection()
    
    # Test Flask server
    flask_ok = test_flask_server()
    
    print("\n" + "=" * 50)
    print("SUMMARY")
    print("=" * 50)
    print(f"MongoDB Atlas: {'✅ WORKING' if mongo_ok else '❌ FAILED'}")
    print(f"Flask Server: {'✅ WORKING' if flask_ok else '❌ FAILED'}")
    
    if mongo_ok and flask_ok:
        print("\n🎉 Everything is working! Your backend should be able to save data.")
    else:
        print("\n⚠️  Issues found. Please check the errors above.")