from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# Simple test endpoint
@app.route('/api/test', methods=['GET'])
def test():
    return jsonify({"status": "success", "message": "Server is running!"})

# Simple login endpoint for testing
@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    
    # Simple test user
    if email == 'test@test.com' and password == 'test123':
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": "1",
                "email": email,
                "fullName": "Test User",
                "userType": "jobseeker"
            }
        })
    else:
        return jsonify({"error": "Invalid credentials"}), 401

if __name__ == '__main__':
    print("Starting simple Flask server on http://127.0.0.1:5000")
    app.run(debug=True, host='127.0.0.1', port=5000)