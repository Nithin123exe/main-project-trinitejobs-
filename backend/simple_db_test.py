from pymongo import MongoClient
from dotenv import load_dotenv
import os

load_dotenv()

MONGO_URI = os.getenv('MONGODB_URI')
print(f"Testing connection to: {MONGO_URI}")

try:
    client = MongoClient(MONGO_URI)
    client.admin.command('ping')
    print("Successfully connected to MongoDB Atlas!")
    
    db = client.jobportal
    
    # Check users collection
    users_count = db.users.count_documents({})
    print(f"Users in database: {users_count}")
    
    # List some users (without passwords)
    users = list(db.users.find({}, {"password": 0}).limit(5))
    for user in users:
        print(f"User: {user.get('email')} - Type: {user.get('userType')}")
    
    # Check jobs collection
    jobs_count = db.jobs.count_documents({})
    print(f"Jobs in database: {jobs_count}")
    
except Exception as e:
    print(f"Error: {e}")
finally:
    try:
        client.close()
    except:
        pass