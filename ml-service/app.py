import os
from flask import Flask, request, jsonify
from flask_cors import CORS
import PyPDF2
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import re
from skills import SKILLS_DB

app = Flask(__name__)
CORS(app)

def extract_text_from_pdf(file):
    try:
        pdf_reader = PyPDF2.PdfReader(file)
        text = ""
        for page in pdf_reader.pages:
            text += page.extract_text()
        return text
    except Exception as e:
        print(f"Error extracting PDF: {e}")
        return ""

def extract_skills(text):
    extracted = set()
    # Normalize text for searching
    clean_text = re.sub(r'[^\w\s]', ' ', text)
    for skill in SKILLS_DB:
        # Check for skill as a whole word, case insensitive
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, clean_text, re.I):
            extracted.add(skill)
    return list(extracted)

@app.route('/', methods=['GET'])
def index():
    return jsonify({
        "message": "AI Resume Analyzer ML Service is running",
        "endpoints": ["/health (GET)", "/analyze (POST)"]
    })

@app.route('/analyze', methods=['POST'])
def analyze():
    if 'resume' not in request.files or 'job_description' not in request.form:
        return jsonify({"error": "Missing resume or job description"}), 400
    
    resume_file = request.files['resume']
    jd_text = request.form['job_description']
    
    if resume_file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    resume_text = extract_text_from_pdf(resume_file)
    
    if not resume_text.strip():
        return jsonify({"error": "Could not extract text from resume"}), 400

    # Similarity
    try:
        vectorizer = TfidfVectorizer(stop_words='english')
        tfidf = vectorizer.fit_transform([resume_text, jd_text])
        similarity_matrix = cosine_similarity(tfidf)
        match_score = round(similarity_matrix[0][1] * 100, 2)
    except Exception as e:
        print(f"Error computing similarity: {e}")
        match_score = 0

    # Skills
    resume_skills = extract_skills(resume_text)
    jd_skills = extract_skills(jd_text)
    
    # Missing skills are those in JD but not in Resume
    missing_skills = [skill for skill in jd_skills if skill not in resume_skills]
    
    return jsonify({
        "status": "success",
        "match_score": match_score,
        "resume_skills": resume_skills,
        "jd_skills": jd_skills,
        "missing_skills": missing_skills,
        "extraction_preview": resume_text[:200] + "..."
    })

@app.route('/health', methods=['GET'])
def health():
    return jsonify({"status": "healthy"})

if __name__ == '__main__':
    app.run(port=5000, debug=True)
