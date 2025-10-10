from pymongo import MongoClient
import hashlib
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")

client = MongoClient(MONGO_URI)
db = client.jobportal

# Check if user exists
user = db.users.find_one({"email": "akash@gmail.com"})
if user:
    print(f"User found: {user['email']}")
    print(f"User type: {user.get('userType')}")
    print(f"Full name: {user.get('fullName')}")
    
    # Check password
    stored_password = user.get('password')
    test_password = hashlib.sha256('password123'.encode()).hexdigest()
    
    print(f"Stored password: {stored_password}")
    print(f"Test password: {test_password}")
    print(f"Passwords match: {stored_password == test_password}")
    
    # Update password if needed
    if stored_password != test_password:
        print("Updating password...")
        db.users.update_one(
            {"email": "akash@gmail.com"},
            {"$set": {"password": test_password}}
        )
        print("Password updated!")
else:
    print("User not found")