from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")

try:
    client = MongoClient(MONGO_URI)
    db = client.jobportal
    
    # Test connection
    client.admin.command('ping')
    print("✅ Connected to MongoDB Atlas")
    
    # Test insert
    test_user = {
        "email": "test@test.com",
        "password": "hashed_password",
        "userType": "jobseeker",
        "fullName": "Test User"
    }
    
    result = db.users.insert_one(test_user)
    print(f"✅ Test user inserted with ID: {result.inserted_id}")
    
    # Test find
    user = db.users.find_one({"email": "test@test.com"})
    print(f"✅ Found user: {user}")
    
    # Clean up
    db.users.delete_one({"_id": result.inserted_id})
    print("✅ Test user deleted")
    
except Exception as e:
    print(f"❌ Error: {e}")