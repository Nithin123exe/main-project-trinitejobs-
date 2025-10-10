from pymongo import MongoClient
import hashlib
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")

client = MongoClient(MONGO_URI)
db = client.jobportal

# Revert password to original
original_password = "b1ca657a40b5435c6b546ff68e686e4ff077877d1d5f26f42299797a64d20c44"

db.users.update_one(
    {"email": "akash@gmail.com"},
    {"$set": {"password": original_password}}
)

print("Password reverted to original")