from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient
from datetime import datetime
import hashlib

app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*", "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"], "allow_headers": ["Content-Type", "Authorization"]}})

@app.after_request
def after_request(response):
    response.headers.add('Access-Control-Allow-Origin', '*')
    response.headers.add('Access-Control-Allow-Headers', 'Content-Type,Authorization')
    response.headers.add('Access-Control-Allow-Methods', 'GET,PUT,POST,DELETE,OPTIONS')
    return response

# MongoDB connection
MONGO_URI = "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal"

try:
    client = MongoClient(MONGO_URI)
    db = client.jobportal
    client.admin.command('ping')
    print("SUCCESS: MongoDB connected")
except Exception as e:
    print(f"ERROR: MongoDB failed: {e}")
    exit(1)

@app.route('/api/test', methods=['GET'])
def test():
    print("Test endpoint called")
    return jsonify({"status": "success", "message": "API is working"})

@app.route('/api/register', methods=['POST'])
def register():
    print("\n=== REGISTER ENDPOINT CALLED ===")
    data = request.get_json()
    print(f"Received data: {data}")
    
    try:
        # Check if user exists
        existing = db.users.find_one({"email": data.get('email')})
        if existing:
            print(f"❌ User already exists: {data.get('email')}")
            return jsonify({"error": "User already exists"}), 409
        
        user_data = {
            "email": data.get('email'),
            "password": hashlib.sha256(data.get('password').encode()).hexdigest(),
            "fullName": data.get('fullName'),
            "userType": data.get('userType'),
            "phone": data.get('phone', ''),
            "created_at": datetime.utcnow()
        }
        
        print(f"Inserting user data: {user_data}")
        result = db.users.insert_one(user_data)
        print(f"✅ User inserted with ID: {result.inserted_id}")
        
        # Verify insertion
        inserted_user = db.users.find_one({"_id": result.inserted_id})
        print(f"✅ Verified in DB: {inserted_user['email']}")
        
        return jsonify({
            "id": str(result.inserted_id),
            "message": "User registered successfully"
        })
        
    except Exception as e:
        print(f"❌ Registration error: {e}")
        return jsonify({"error": str(e)}), 500

@app.route('/api/login', methods=['POST'])
def login():
    print("\n=== LOGIN ENDPOINT CALLED ===")
    data = request.get_json()
    print(f"Login attempt: {data.get('email')}")
    
    try:
        user = db.users.find_one({"email": data.get('email')})
        if not user:
            print(f"❌ User not found: {data.get('email')}")
            return jsonify({"error": "Invalid email or password"}), 401
        
        # Check password
        hashed_password = hashlib.sha256(data.get('password').encode()).hexdigest()
        if user['password'] != hashed_password:
            print(f"❌ Wrong password for: {data.get('email')}")
            return jsonify({"error": "Invalid email or password"}), 401
        
        print(f"✅ Login successful: {user['email']}")
        
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": str(user['_id']),
                "email": user['email'],
                "fullName": user['fullName'],
                "userType": user['userType']
            }
        })
        
    except Exception as e:
        print(f"❌ Login error: {e}")
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)