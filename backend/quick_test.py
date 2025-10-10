from pymongo import MongoClient
from datetime import datetime
import hashlib

# Connection
MONGO_URI = "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal"

try:
    client = MongoClient(MONGO_URI)
    db = client.jobportal
    
    # Test connection
    client.admin.command('ping')
    print("✅ Connected to MongoDB")
    
    # Test insert
    test_user = {
        "email": "quicktest@test.com",
        "password": hashlib.sha256("test123".encode()).hexdigest(),
        "userType": "jobseeker",
        "fullName": "Quick Test",
        "created_at": datetime.utcnow()
    }
    
    result = db.users.insert_one(test_user)
    print(f"✅ Inserted user: {result.inserted_id}")
    
    # Test find
    found = db.users.find_one({"email": "quicktest@test.com"})
    print(f"✅ Found user: {found['fullName']}")
    
    # Count users
    count = db.users.count_documents({})
    print(f"✅ Total users in DB: {count}")
    
    # Clean up
    db.users.delete_one({"_id": result.inserted_id})
    print("✅ Test user deleted")
    
except Exception as e:
    print(f"❌ Error: {e}")