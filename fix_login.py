import os
from pymongo import MongoClient
from dotenv import load_dotenv
import hashlib

load_dotenv()

MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")

client = MongoClient(MONGO_URI)
db = client.jobportal

# Fix the test user password
email = "test@example.com"
new_password = "password123"
hashed_password = hashlib.sha256(new_password.encode()).hexdigest()

result = db.users.update_one(
    {"email": email},
    {"$set": {"password": hashed_password}}
)

print(f"Updated {result.modified_count} user(s)")
print(f"Login with: {email} / {new_password}")