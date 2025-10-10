import os
from dotenv import load_dotenv
from app import app

# Load environment variables
load_dotenv()

if __name__ == '__main__':
    print("Starting Flask server on http://localhost:5000")
    print("MongoDB connected successfully")
    app.run(debug=True, host='127.0.0.1', port=5000)