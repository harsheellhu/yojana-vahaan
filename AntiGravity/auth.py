import sqlite3
import hashlib
import os

DB_PATH = os.path.join(os.path.dirname(__file__), "database.sqlite")

def get_db_connection():
    conn = sqlite3.connect(DB_PATH, check_same_thread=False)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db_connection()
    c = conn.cursor()
    # Create Users table (added dynamic columns safely)
    c.execute('''
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            email TEXT UNIQUE NOT NULL,
            password_hash TEXT NOT NULL
        )
    ''')
    
    # Safe migrations for new fields
    new_columns = {
        "name": "TEXT",
        "age": "INTEGER",
        "gender": "TEXT",
        "location": "TEXT",
        "pfp_url": "TEXT",
        "dob": "TEXT",
        "pincode": "TEXT",
        "state": "TEXT",
        "district": "TEXT",
        "income": "TEXT",
        "aadhaar": "TEXT",
        "job_status": "TEXT",
        "job_field": "TEXT",
        "caste_category": "TEXT"
    }
    
    for col, ctype in new_columns.items():
        try:
            c.execute(f"ALTER TABLE users ADD COLUMN {col} {ctype}")
        except sqlite3.OperationalError:
            pass # Column already exists
    # Create Profiles table
    c.execute('''
        CREATE TABLE IF NOT EXISTS profiles (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            profile_name TEXT NOT NULL,
            state TEXT,
            category TEXT,
            language TEXT,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    ''')
    # Create History table
    c.execute('''
        CREATE TABLE IF NOT EXISTS history (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            user_id INTEGER NOT NULL,
            query TEXT,
            timestamp DATETIME DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(user_id) REFERENCES users(id)
        )
    ''')
    conn.commit()
    conn.close()

def hash_password(password: str) -> str:
    return hashlib.sha256(password.encode()).hexdigest()

def create_user(email, password):
    conn = get_db_connection()
    c = conn.cursor()
    try:
        c.execute('INSERT INTO users (email, password_hash) VALUES (?, ?)', 
                  (email, hash_password(password)))
        conn.commit()
        return True
    except sqlite3.IntegrityError:
        return False
    finally:
        conn.close()

def authenticate_user(email, password):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('SELECT id, email FROM users WHERE email=? AND password_hash=?', 
              (email, hash_password(password)))
    user = c.fetchone()
    conn.close()
    return dict(user) if user else None

def save_profile(user_id, profile_name, state, category, language="English"):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('''
        INSERT INTO profiles (user_id, profile_name, state, category, language) 
        VALUES (?, ?, ?, ?, ?)
    ''', (user_id, profile_name, state, category, language))
    conn.commit()
    conn.close()

def get_profiles(user_id):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('SELECT * FROM profiles WHERE user_id=?', (user_id,))
    profiles = c.fetchall()
    conn.close()
    return [dict(p) for p in profiles]

def save_history(user_id, query):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('INSERT INTO history (user_id, query) VALUES (?, ?)', (user_id, query))
    conn.commit()
    conn.close()

def get_history(user_id):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('SELECT * FROM history WHERE user_id=? ORDER BY timestamp DESC', (user_id,))
    history = c.fetchall()
    conn.close()
    return [dict(h) for h in history]

def update_user_profile(user_id, name, age, gender, location, pfp_url=None, dob=None, pincode=None, state=None, district=None, income=None, aadhaar=None, job_status=None, job_field=None, caste_category=None):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('''
        UPDATE users 
        SET name=?, age=?, gender=?, location=?, pfp_url=COALESCE(?, pfp_url), dob=?, pincode=?, state=?, district=?, income=?, aadhaar=?, job_status=?, job_field=?, caste_category=?
        WHERE id=?
    ''', (name, age, gender, location, pfp_url, dob, pincode, state, district, income, aadhaar, job_status, job_field, caste_category, user_id))
    conn.commit()
    conn.close()

def get_user_profile(user_id):
    conn = get_db_connection()
    c = conn.cursor()
    c.execute('SELECT id, email, name, age, gender, location, pfp_url, dob, pincode, state, district, income, aadhaar, job_status, job_field, caste_category FROM users WHERE id=?', (user_id,))
    user = c.fetchone()
    conn.close()
    return dict(user) if user else None

# Initialize DB on load
init_db()
