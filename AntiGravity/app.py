import streamlit as st
import os
from streamlit_mic_recorder import speech_to_text
import auth
from agent import process_query

# Configure Page
st.set_page_config(
    page_title="AntiGravity PolicyPilot", 
    page_icon="⚖️", 
    layout="wide",
    initial_sidebar_state="expanded"
)

# Custom CSS for Dark Theme + Red Accents
st.markdown("""
    <style>
    .stButton>button {
        background-color: #e50914 !important;
        color: white !important;
        border-radius: 8px !important;
        font-weight: bold;
        border: none;
    }
    .stButton>button:hover {
        background-color: #f7111d !important;
    }
    .warning-box {
        background-color: #3b0909;
        border-left: 5px solid #ff3333;
        padding: 10px;
        color: #ffcccc;
        border-radius: 5px;
        margin: 10px 0;
    }
    .card {
        background-color: #1f1f1f;
        padding: 20px;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        margin: 10px 0;
    }
    </style>
""", unsafe_allow_html=True)

def login_register_page():
    st.title("🛡️ AntiGravity Account")
    
    col1, col2 = st.columns(2)
    
    with col1:
        st.subheader("Login")
        login_email = st.text_input("Email", key="login_email")
        login_pass = st.text_input("Password", type="password", key="login_pass")
        if st.button("Login"):
            user = auth.authenticate_user(login_email, login_pass)
            if user:
                st.session_state['user'] = user
                st.success("Logged in successfully!")
                st.rerun()
            else:
                st.error("Invalid credentials.")
                
    with col2:
        st.subheader("Sign Up")
        reg_email = st.text_input("Email", key="reg_email")
        reg_pass = st.text_input("Password", type="password", key="reg_pass")
        if st.button("Sign Up"):
            if auth.create_user(reg_email, reg_pass):
                st.success("Account created! Please log in.")
            else:
                st.error("Email already exists.")

def dashboard_page():
    user = st.session_state.get('user')
    if not user:
        st.error("You are not logged in.")
        return
        
    st.sidebar.title(f"Welcome, {user['email']}")
    if st.sidebar.button("Logout"):
        st.session_state.pop('user')
        st.rerun()
        
    st.title("🏛️ AntiGravity: PolicyPilot Dashboard")
    st.markdown("Discover Government Schemes tailored to your needs using Local AI.")
    
    tabs = st.tabs(["🔍 New Query", "👤 My Profiles", "📜 History"])
    
    with tabs[0]:
        st.header("Find Schemes & Fill Applications")
        
        col1, col2 = st.columns([1, 1])
        with col1:
            state = st.selectbox("State of Residence", ["Central/All India", "Maharashtra", "Gujarat", "Delhi", "Karnataka", "Tamil Nadu", "UP", "Bihar", "Other"])
            category = st.selectbox("Need Category", ["Agriculture", "Education", "Health", "Housing", "Employment", "Other"])
            lang = st.selectbox("Preferred Language", ["English", "Hindi", "Gujarati"])
            
        with col2:
            st.markdown("### Profile Actions")
            profile_name = st.text_input("Save Output as Profile Name (Optional)")
            if st.button("Save Profile Defaults"):
                auth.save_profile(user['id'], profile_name or "Default", state, category, lang)
                st.success("Profile Defaults Saved!")
                
        st.markdown("### Upload Documents")
        uploaded_files = st.file_uploader("Upload Aadhaar, Income Certificate, etc. (PDFs)", accept_multiple_files=True, type=['pdf'])
        
        st.markdown("### Describe Your Situation")
        query_text = st.text_area("Type your situation in plain language...")
        
        st.markdown("#### Or speak your situation:")
        mic_text = speech_to_text(language='en', use_container_width=True, just_once=True, key='STT')
        if mic_text:
            query_text = mic_text
            st.info(f"🎤 Heard: {mic_text}")
            
        if st.button("🚀 Analyze & Generate Policy Responses", use_container_width=True):
            if query_text.strip() == "":
                st.warning("Please provide a query.")
            else:
                auth.save_history(user['id'], query_text)
                
                with st.spinner("🤖 Analyzing local vector database and crunching policies with Ollama..."):
                    response = process_query(query_text, state, category, lang)
                    
                    st.markdown("<div class='card'>", unsafe_allow_html=True)
                    sections = response.split("===")
                    
                    for section in sections:
                        if section.strip() == "": continue
                        
                        if "CONFLICT FLAG" in section:
                            st.markdown(f"<div class='warning-box'><h3>⚠️ CONFLICT DETECTED</h3>{section.replace('CONFLICT FLAG', '')}</div>", unsafe_allow_html=True)
                        elif "SCHEMES" in section:
                            st.subheader("✅ Qualifying Schemes")
                            st.markdown(section.replace("SCHEMES", ""))
                        elif "CHECKLIST" in section:
                            st.subheader("📋 Application Checklist")
                            st.markdown(section.replace("CHECKLIST", ""))
                            if st.download_button("Download Checklist as PDF", data=section.replace("CHECKLIST", ""), file_name="checklist.txt"):
                                pass
                        elif "FORM" in section:
                            st.subheader("📝 Auto-filled Draft Application")
                            st.markdown(section.replace("FORM", ""))
                        elif "SUMMARY" in section:
                            st.subheader("📖 Plain Language Summary")
                            st.markdown(section.replace("SUMMARY", ""))
                        else:
                            st.markdown(section)
                    
                    st.markdown("</div>", unsafe_allow_html=True)

    with tabs[1]:
        st.header("Saved Profiles")
        profiles = auth.get_profiles(user['id'])
        if profiles:
            for p in profiles:
                st.markdown(f"<div class='card'><b>{p['profile_name']}</b><br>State: {p['state']} | Category: {p['category']} | Lang: {p['language']}</div>", unsafe_allow_html=True)
        else:
            st.info("No saved profiles.")
            
    with tabs[2]:
        st.header("Query History")
        history = auth.get_history(user['id'])
        if history:
            for h in history:
                st.markdown(f"**[{h['timestamp']}]** {h['query']}")
        else:
            st.info("No query history.")

def main():
    if 'user' not in st.session_state:
        login_register_page()
    else:
        dashboard_page()

if __name__ == "__main__":
    main()
