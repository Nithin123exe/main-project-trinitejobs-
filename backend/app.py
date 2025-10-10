from flask import Flask, request, jsonify
from pymongo import MongoClient
from bson import ObjectId
import os
from datetime import datetime
from dotenv import load_dotenv
import hashlib
import re

load_dotenv()

app = Flask(__name__)

@app.after_request
def after_request(response):
    response.headers['Access-Control-Allow-Origin'] = '*'
    response.headers['Access-Control-Allow-Headers'] = 'Content-Type,Authorization'
    response.headers['Access-Control-Allow-Methods'] = 'GET,PUT,POST,DELETE,OPTIONS'
    return response

# MongoDB Atlas connection with better error handling
MONGO_URI = os.getenv('MONGODB_URI', "mongodb+srv://jobportal_user:jovinithin_123@jobportal.pnp4szn.mongodb.net/jobportal?retryWrites=true&w=majority&appName=Jobportal")
print(f"Connecting to MongoDB: {MONGO_URI}")

try:
    client = MongoClient(
        MONGO_URI,
        serverSelectionTimeoutMS=5000,
        connectTimeoutMS=5000,
        socketTimeoutMS=5000,
        maxPoolSize=50,
        retryWrites=True
    )
    db = client.jobportal
    # Test connection
    client.admin.command('ping')
    print("[SUCCESS] Connected to MongoDB Atlas")
except Exception as e:
    print(f"[ERROR] MongoDB connection failed: {e}")
    print("[INFO] Continuing without database connection for testing...")
    client = None
    db = None

# Helper function to hash passwords
def hash_password(password):
    return hashlib.sha256(password.encode()).hexdigest()

# Helper function to validate email
def is_valid_email(email):
    pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
    return re.match(pattern, email) is not None

# Database connection check helper
def check_db_connection():
    if client is None or db is None:
        return False, "Database not connected"
    try:
        client.admin.command('ping')
        return True, "Database connected"
    except Exception as e:
        return False, str(e)

# Test connection
@app.route('/api/test', methods=['GET'])
def test_connection():
    print("[TEST] Connection test endpoint called")
    connected, message = check_db_connection()
    
    return jsonify({"status": "success" if connected else "error", "message": message}), 200 if connected else 500

# Jobs endpoints
@app.route('/api/jobs', methods=['GET'])
def get_jobs():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        jobs = list(db.jobs.find())
        for job in jobs:
            job['_id'] = str(job['_id'])
        return jsonify(jobs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/jobs', methods=['POST'])
def create_job():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        job_data = request.json
        job_data['created_at'] = datetime.utcnow()
        job_data['status'] = 'active'
        job_data['applications_count'] = 0
        
        # Validate required fields - simplified for profile job posting
        if not job_data.get('title'):
            return jsonify({"error": "Job title is required"}), 400
        
        result = db.jobs.insert_one(job_data)
        return jsonify({"id": str(result.inserted_id), "message": "Job posted successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/jobs/<job_id>', methods=['GET'])
def get_job(job_id):
    try:
        job = db.jobs.find_one({"_id": ObjectId(job_id)})
        if job:
            job['_id'] = str(job['_id'])
            return jsonify(job)
        return jsonify({"error": "Job not found"}), 404
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/jobs/<job_id>', methods=['DELETE'])
def delete_job(job_id):
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        result = db.jobs.delete_one({"_id": ObjectId(job_id)})
        if result.deleted_count == 0:
            return jsonify({"error": "Job not found"}), 404
            
        # Also delete related applications
        db.applications.delete_many({"job_id": job_id})
        
        return jsonify({"message": "Job deleted successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# User Registration
@app.route('/api/register', methods=['POST'])
def register_user():
    try:
        print(f"Received registration request: {request.method}")
        print(f"Request data: {request.get_json()}")
        data = request.json
        email = data.get('email')
        password = data.get('password')
        user_type = data.get('userType', 'jobseeker')  # 'jobseeker' or 'employer'
        
        # Validation
        if not email or not password:
            return jsonify({"error": "Email and password are required"}), 400
        
        if not is_valid_email(email):
            return jsonify({"error": "Invalid email format"}), 400
            
        if len(password) < 6:
            return jsonify({"error": "Password must be at least 6 characters"}), 400
        
        # Check if user already exists
        existing_user = db.users.find_one({"email": email})
        if existing_user:
            return jsonify({"error": "User already exists with this email"}), 409
        
        # Create user document with all required fields
        user_data = {
            "email": email,
            "password": hash_password(password),
            "userType": user_type,
            "fullName": data.get('fullName', ''),
            "phone": data.get('phone', ''),
            "created_at": datetime.utcnow(),
            "last_login": None,
            "profile_completed": False
        }
        
        # Add type-specific fields
        if user_type == 'employer':
            user_data.update({
                "companyName": data.get('companyName', ''),
                "companySize": data.get('companySize', ''),
                "industry": data.get('industry', '')
            })
        else:
            user_data.update({
                "skills": data.get('skills', []),
                "experience": data.get('experience', ''),
                "location": data.get('location', '')
            })
        
        print(f"Inserting user data: {user_data}")
        result = db.users.insert_one(user_data)
        print(f"[SUCCESS] User registered with ID: {result.inserted_id}")
        
        # Verify insertion with detailed logging
        inserted_user = db.users.find_one({"_id": result.inserted_id})
        print(f"Verified user in DB - Email: {inserted_user['email']}, UserType: {inserted_user.get('userType')}")
        
        return jsonify({
            "id": str(result.inserted_id), 
            "message": "User registered successfully",
            "userType": user_type
        })
    except Exception as e:
        print(f"[ERROR] Registration failed: {e}")
        return jsonify({"error": str(e)}), 500

# User Login
@app.route('/api/login', methods=['POST'])
def login_user():
    try:
        print(f"[LOGIN] Received login request: {request.method}")
        print(f"[LOGIN] Request data: {request.get_json()}")
        data = request.json
        email = data.get('email')
        password = data.get('password')
        
        if not email or not password:
            print(f"[LOGIN] Missing email or password")
            return jsonify({"error": "Email and password are required"}), 400
        
        # Find user
        user = db.users.find_one({"email": email})
        print(f"[LOGIN] Login attempt for: {email}")
        print(f"[LOGIN] User found: {user is not None}")
        
        if not user:
            print(f"[LOGIN] User not found for email: {email}")
            return jsonify({"error": "Invalid email or password"}), 401
        
        print(f"[LOGIN] User data: {user.get('email')}, UserType: {user.get('userType')}")
        
        # Verify password
        hashed_input = hash_password(password)
        stored_password = user.get('password')
        print(f"[LOGIN] Password verification - Match: {stored_password == hashed_input}")
        
        if stored_password != hashed_input:
            print(f"[LOGIN] Password mismatch for user: {email}")
            return jsonify({"error": "Invalid email or password"}), 401
        
        # Update last login
        update_result = db.users.update_one(
            {"_id": user['_id']},
            {"$set": {"last_login": datetime.utcnow()}}
        )
        print(f"[LOGIN] Last login updated: {update_result.modified_count} documents")
        
        # Return user data (without password)
        user_response = {
            "id": str(user['_id']),
            "email": user['email'],
            "userType": user.get('userType', 'jobseeker'),
            "fullName": user.get('fullName', ''),
            "phone": user.get('phone', ''),
            "profile_completed": user.get('profile_completed', False)
        }
        
        if user.get('userType') == 'employer':
            user_response.update({
                "companyName": user.get('companyName', ''),
                "companySize": user.get('companySize', ''),
                "industry": user.get('industry', '')
            })
        else:
            user_response.update({
                "skills": user.get('skills', []),
                "experience": user.get('experience', ''),
                "location": user.get('location', '')
            })
        
        print(f"[LOGIN] Successful login for: {email}, UserType: {user_response['userType']}")
        
        return jsonify({
            "message": "Login successful",
            "user": user_response
        })
    except Exception as e:
        print(f"[LOGIN] Error: {e}")
        return jsonify({"error": str(e)}), 500

# Get User Profile
@app.route('/api/users/<user_id>', methods=['GET'])
def get_user(user_id):
    try:
        user = db.users.find_one({"_id": ObjectId(user_id)})
        if not user:
            return jsonify({"error": "User not found"}), 404
        
        # Remove password from response
        user.pop('password', None)
        user['_id'] = str(user['_id'])
        return jsonify(user)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Update User Profile
@app.route('/api/users/<user_id>', methods=['PUT'])
def update_user(user_id):
    try:
        data = request.json
        
        # Remove sensitive fields that shouldn't be updated via this endpoint
        data.pop('password', None)
        data.pop('email', None)
        data.pop('created_at', None)
        
        data['updated_at'] = datetime.utcnow()
        
        result = db.users.update_one(
            {"_id": ObjectId(user_id)},
            {"$set": data}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "User not found"}), 404
        
        return jsonify({"message": "Profile updated successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get All Users (Admin endpoint)
@app.route('/api/users', methods=['GET'])
def get_all_users():
    try:
        users = list(db.users.find({}, {"password": 0}))  # Exclude passwords
        for user in users:
            user['_id'] = str(user['_id'])
        return jsonify(users)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Search endpoint
@app.route('/api/search', methods=['GET'])
def search_jobs():
    try:
        query = request.args.get('q', '')
        location = request.args.get('location', '')
        
        search_filter = {}
        if query:
            search_filter['$or'] = [
                {"title": {"$regex": query, "$options": "i"}},
                {"description": {"$regex": query, "$options": "i"}},
                {"company": {"$regex": query, "$options": "i"}}
            ]
        if location:
            search_filter['location'] = {"$regex": location, "$options": "i"}
            
        jobs = list(db.jobs.find(search_filter))
        for job in jobs:
            job['_id'] = str(job['_id'])
        return jsonify(jobs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Job Applications
@app.route('/api/applications', methods=['POST'])
def apply_for_job():
    try:
        data = request.json
        job_id = data.get('job_id')
        user_id = data.get('user_id')
        
        if not job_id or not user_id:
            return jsonify({"error": "Job ID and User ID are required"}), 400
        
        # Check if already applied
        existing_application = db.applications.find_one({
            "job_id": job_id,
            "user_id": user_id
        })
        
        if existing_application:
            return jsonify({"error": "Already applied for this job"}), 409
        
        application_data = {
            "job_id": job_id,
            "user_id": user_id,
            "cover_letter": data.get('cover_letter', ''),
            "resume_url": data.get('resume_url', ''),
            "status": "pending",
            "applied_at": datetime.utcnow()
        }
        
        result = db.applications.insert_one(application_data)
        
        # Update job applications count
        db.jobs.update_one(
            {"_id": ObjectId(job_id)},
            {"$inc": {"applications_count": 1}}
        )
        
        return jsonify({
            "id": str(result.inserted_id),
            "message": "Application submitted successfully"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get Applications for a Job (Employer view)
@app.route('/api/jobs/<job_id>/applications', methods=['GET'])
def get_job_applications(job_id):
    try:
        applications = list(db.applications.find({"job_id": job_id}))
        
        # Get user details for each application
        for app in applications:
            app['_id'] = str(app['_id'])
            user = db.users.find_one({"_id": ObjectId(app['user_id'])}, {"password": 0})
            if user:
                user['_id'] = str(user['_id'])
                app['user_details'] = user
        
        return jsonify(applications)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get User's Applications (Job seeker view)
@app.route('/api/users/<user_id>/applications', methods=['GET'])
def get_user_applications(user_id):
    try:
        applications = list(db.applications.find({"user_id": user_id}))
        
        # Get job details for each application
        for app in applications:
            app['_id'] = str(app['_id'])
            job = db.jobs.find_one({"_id": ObjectId(app['job_id'])})
            if job:
                job['_id'] = str(job['_id'])
                app['job_details'] = job
        
        return jsonify(applications)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Update Application Status (Employer action)
@app.route('/api/applications/<application_id>', methods=['PUT'])
def update_application_status(application_id):
    try:
        data = request.json
        status = data.get('status')
        
        if status not in ['pending', 'reviewed', 'shortlisted', 'rejected', 'hired']:
            return jsonify({"error": "Invalid status"}), 400
        
        result = db.applications.update_one(
            {"_id": ObjectId(application_id)},
            {"$set": {
                "status": status,
                "updated_at": datetime.utcnow(),
                "employer_notes": data.get('notes', '')
            }}
        )
        
        if result.matched_count == 0:
            return jsonify({"error": "Application not found"}), 404
        
        return jsonify({"message": "Application status updated successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get Jobs by Employer
@app.route('/api/employers/<employer_id>/jobs', methods=['GET'])
def get_employer_jobs(employer_id):
    try:
        jobs = list(db.jobs.find({"employer_id": employer_id}))
        for job in jobs:
            job['_id'] = str(job['_id'])
        return jsonify(jobs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Get Jobs by Company Name
@app.route('/api/jobs/company/<company_name>', methods=['GET'])
def get_jobs_by_company(company_name):
    try:
        jobs = list(db.jobs.find({"company": {"$regex": company_name, "$options": "i"}}))
        for job in jobs:
            job['_id'] = str(job['_id'])
        return jsonify(jobs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Saved Jobs endpoints
@app.route('/api/users/<user_id>/saved-jobs', methods=['POST'])
def save_job(user_id):
    try:
        data = request.json
        job_id = data.get('job_id')
        
        if not job_id:
            return jsonify({"error": "Job ID is required"}), 400
        
        # Check if already saved
        existing = db.saved_jobs.find_one({"user_id": user_id, "job_id": job_id})
        if existing:
            return jsonify({"error": "Job already saved"}), 409
        
        saved_job = {
            "user_id": user_id,
            "job_id": job_id,
            "saved_at": datetime.utcnow()
        }
        
        result = db.saved_jobs.insert_one(saved_job)
        return jsonify({"id": str(result.inserted_id), "message": "Job saved successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/users/<user_id>/saved-jobs', methods=['GET'])
def get_saved_jobs(user_id):
    try:
        saved_jobs = list(db.saved_jobs.find({"user_id": user_id}))
        
        # Get job details for each saved job
        for saved_job in saved_jobs:
            saved_job['_id'] = str(saved_job['_id'])
            job = db.jobs.find_one({"_id": ObjectId(saved_job['job_id'])})
            if job:
                job['_id'] = str(job['_id'])
                saved_job['job_details'] = job
        
        return jsonify(saved_jobs)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/users/<user_id>/saved-jobs/<job_id>', methods=['DELETE'])
def unsave_job(user_id, job_id):
    try:
        result = db.saved_jobs.delete_one({"user_id": user_id, "job_id": job_id})
        if result.deleted_count == 0:
            return jsonify({"error": "Saved job not found"}), 404
        return jsonify({"message": "Job unsaved successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Candidates endpoints
@app.route('/api/candidates', methods=['GET'])
def get_candidates():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        # Get query parameters for search/filter
        search = request.args.get('search', '')
        skill = request.args.get('skill', '')
        location = request.args.get('location', '')
        
        # Build search filter - only show complete profiles
        search_filter = {
            "userType": "jobseeker",
            "profile_completed": True,
            "skills": {"$exists": True, "$ne": []},
            "location": {"$exists": True, "$ne": ""}
        }
        
        if search:
            search_filter['$or'] = [
                {"fullName": {"$regex": search, "$options": "i"}},
                {"title": {"$regex": search, "$options": "i"}}
            ]
        
        if skill:
            search_filter['skills'] = {"$regex": skill, "$options": "i"}
            
        if location:
            search_filter['location'] = {"$regex": location, "$options": "i"}
        
        candidates = list(db.users.find(search_filter, {"password": 0}))
        for candidate in candidates:
            candidate['_id'] = str(candidate['_id'])
            # Add default values if missing
            candidate['title'] = candidate.get('title', 'Software Developer')
            candidate['experience'] = candidate.get('experience', '2+ years')
            candidate['skills'] = candidate.get('skills', [])
            candidate['salary'] = candidate.get('salary', '$80k - $120k')
            candidate['availability'] = candidate.get('availability', 'Available')
            candidate['rating'] = candidate.get('rating', 4.5)
            
        return jsonify(candidates)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/api/candidates', methods=['POST'])
def create_candidate():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        candidate_data = request.json
        candidate_data['userType'] = 'jobseeker'
        candidate_data['created_at'] = datetime.utcnow()
        candidate_data['rating'] = 4.5
        candidate_data['availability'] = 'Available'
        
        result = db.users.insert_one(candidate_data)
        return jsonify({"id": str(result.inserted_id), "message": "Candidate profile created successfully"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Companies endpoint
@app.route('/api/companies', methods=['GET'])
def get_companies():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        # Get query parameters for search
        search = request.args.get('search', '')
        
        # Build search filter for employers
        search_filter = {"userType": "employer"}
        
        if search:
            search_filter['$or'] = [
                {"companyName": {"$regex": search, "$options": "i"}},
                {"fullName": {"$regex": search, "$options": "i"}},
                {"industry": {"$regex": search, "$options": "i"}}
            ]
        
        companies = list(db.users.find(search_filter, {"password": 0}))
        
        # Process company data and add job counts
        for company in companies:
            company['_id'] = str(company['_id'])
            
            # Count jobs posted by this company
            job_count = db.jobs.count_documents({"company": company.get('companyName', '')})
            company['openJobs'] = job_count
            
            # Add default values if missing
            company['name'] = company.get('companyName', 'Company Name')
            company['industry'] = company.get('industry', 'Technology')
            company['location'] = company.get('location', 'Location not specified')
            company['employees'] = company.get('companySize', '1-50')
            company['rating'] = 4.5  # Default rating
            company['description'] = f"Join {company.get('companyName', 'our company')} and be part of our growing team."
            company['website'] = f"{company.get('companyName', 'company').lower().replace(' ', '')}.com"
            
        return jsonify(companies)
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Company Profile
@app.route('/api/company-profile', methods=['POST'])
def save_company_profile():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        profile_data = request.json
        profile_data['created_at'] = datetime.utcnow()
        profile_data['updated_at'] = datetime.utcnow()
        
        # Validate required fields
        if not profile_data.get('companyName'):
            return jsonify({"error": "Company name is required"}), 400
        
        result = db.company_profiles.insert_one(profile_data)
        return jsonify({
            "id": str(result.inserted_id),
            "message": "Company profile saved successfully"
        })
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# Candidate Profile
@app.route('/api/candidate-profile', methods=['POST'])
def save_candidate_profile():
    try:
        if db is None:
            return jsonify({"error": "Database not connected"}), 500
            
        profile_data = request.json
        email = profile_data.get('email')
        
        # Validate required fields
        if not profile_data.get('fullName'):
            return jsonify({"error": "Full name is required"}), 400
        if not email:
            return jsonify({"error": "Email is required"}), 400
            
        # Check if user exists
        existing_user = db.users.find_one({"email": email})
        
        if existing_user:
            # Update existing user
            update_data = {
                "fullName": profile_data.get('fullName'),
                "phone": profile_data.get('phone', ''),
                "location": profile_data.get('location', ''),
                "skills": profile_data.get('skills', []),
                "experience": profile_data.get('experience', ''),
                "title": profile_data.get('title', ''),
                "salary": profile_data.get('salary', ''),
                "jobType": profile_data.get('jobType', ''),
                "education": profile_data.get('education', ''),
                "certifications": profile_data.get('certifications', ''),
                "updated_at": datetime.utcnow(),
                "profile_completed": True,
                "rating": 4.5,
                "availability": "Available"
            }
            
            result = db.users.update_one(
                {"email": email},
                {"$set": update_data}
            )
            
            if result.modified_count > 0:
                return jsonify({"message": "Profile updated successfully"})
            else:
                return jsonify({"message": "No changes made to profile"})
        else:
            # Create new user if doesn't exist
            profile_data['userType'] = 'jobseeker'
            profile_data['created_at'] = datetime.utcnow()
            profile_data['updated_at'] = datetime.utcnow()
            profile_data['rating'] = 4.5
            profile_data['availability'] = 'Available'
            profile_data['profile_completed'] = True
            
            result = db.users.insert_one(profile_data)
            return jsonify({
                "id": str(result.inserted_id),
                "message": "Candidate profile created successfully"
            })
            
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)