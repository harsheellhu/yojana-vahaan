# api_server.py – FastAPI backend for AntiGravity

import os
from fastapi import FastAPI, HTTPException, Form, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from typing import List
import auth
from agent import process_query

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ---------- Pydantic models ----------
class AuthPayload(BaseModel):
    email: str
    password: str

class QueryPayload(BaseModel):
    user_id: int
    query_text: str
    state: str = "Central/All India"
    category: str = "General"
    language: str = "English"

class UserProfilePayload(BaseModel):
    user_id: int
    name: str
    age: int | None = None
    gender: str
    location: str | None = None
    pfp_url: str | None = None
    dob: str | None = None
    pincode: str | None = None
    state: str | None = None
    district: str | None = None
    income: str | None = None
    aadhaar: str | None = None
    job_status: str | None = None
    job_field: str | None = None
    caste_category: str | None = None


# ---------- Helper ----------
UPLOAD_DIR = os.path.join(os.path.dirname(__file__), "data", "uploads")
os.makedirs(UPLOAD_DIR, exist_ok=True)

# ---------- Auth endpoints ----------
@app.post("/signup")
async def signup(payload: AuthPayload):
    created = auth.create_user(payload.email, payload.password)
    if not created:
        raise HTTPException(status_code=400, detail="Email already exists")
    user_id = auth.get_user_profile(payload.email) # Or we can just log them in
    return {"msg": "Account created"}

@app.post("/login")
async def login_user(user: AuthPayload):
    user_obj = auth.authenticate_user(user.email, user.password)
    if user_obj:
        return {"message": "Login successful", "user_id": user_obj["id"], "email": user_obj["email"]}
    raise HTTPException(status_code=400, detail="Invalid credentials")

@app.post("/google-login")
async def google_login(data: dict):
    email = data.get("email")
    if not email:
        raise HTTPException(status_code=400, detail="Email is required from OAuth")
    # Using authenticate_user just to get the user if exists
    user_obj = auth.authenticate_user(email, "google_oauth_dummy_password_xyz123")
    if not user_obj:
        auth.create_user(email, "google_oauth_dummy_password_xyz123")
        user_obj = auth.authenticate_user(email, "google_oauth_dummy_password_xyz123")
    return {"message": "Google Login successful", "user_id": user_obj["id"], "email": email}

# ---------- User Profile endpoints ----------
@app.get("/user-profile/{user_id}")
async def get_user_profile_data(user_id: int):
    profile = auth.get_user_profile(user_id)
    if not profile:
        raise HTTPException(status_code=404, detail="User not found")
    return profile

@app.post("/user-profile")
async def update_user_profile_data(payload: UserProfilePayload):
    auth.update_user_profile(
        payload.user_id, 
        payload.name, 
        payload.age, 
        payload.gender, 
        payload.location, 
        payload.pfp_url,
        payload.dob,
        payload.pincode,
        payload.state,
        payload.district,
        payload.income,
        payload.aadhaar,
        payload.job_status,
        payload.job_field,
        payload.caste_category
    )
    return {"message": "Profile updated successfully"}

# ---------- File upload ----------
@app.post("/upload")
async def upload_files(user_id: int = Form(...), files: List[UploadFile] = File(...)):
    saved_paths = []
    for f in files:
        dest_path = os.path.join(UPLOAD_DIR, f.filename)
        with open(dest_path, "wb") as out:
            content = await f.read()
            out.write(content)
        saved_paths.append(dest_path)
    # Optionally store paths in DB via auth.save_uploaded_files(user_id, saved_paths)
    return {"saved": saved_paths}

# ---------- Query endpoint ----------
@app.post("/query")
async def query(payload: QueryPayload):
    try:
        user = auth.get_user_profile(payload.user_id)
        demo_str = f"Name: {user.get('name')}, DOB: {user.get('dob')}, Gender: {user.get('gender')}, Caste/Category: {user.get('caste_category', 'General')}, District: {user.get('district')}, State: {user.get('state')}, Income: {user.get('income')}, Job Status: {user.get('job_status')}, Sector: {user.get('job_field')}, Aadhaar: {'Yes' if user.get('aadhaar') else 'No'}" if user and user.get('name') else ""
        
        response = process_query(
            payload.query_text,
            payload.state,
            payload.category,
            payload.language,
            user_context=demo_str
        )
        return {"response": response}
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# ---------- Profiles ----------
@app.get("/profiles/{user_id}")
async def get_profiles(user_id: int):
    profiles = auth.get_profiles(user_id)
    return {"profiles": profiles}

# ---------- History ----------
@app.get("/history/{user_id}")
async def get_history(user_id: int):
    history = auth.get_history(user_id)
    return {"history": history}

# ---------- Health check ----------
@app.get("/health")
async def health():
    return JSONResponse(content={"status": "ok"})
