# 👥 Team Details

**K Sri Charan**  
📞 9440386496  
📧 katamonisricharan@gmail.com  
🆔 Roll No: 100523733025  

**K Manish**  
📞 8247560127  
📧 manishgoud796@gmail.com  
🆔 Roll No: 100523733030  

**J Manikanth**  
📞 8317613604  
📧 manikanthreddyjilkapally@gmail.com  
🆔 Roll No: 100523733024  

---

# 🚀 ExpertHire – AI Powered Candidate Evaluation Platform

> A structured, AI-assisted hiring platform that combines intelligent resume screening, real-time speech evaluation, and human judgment to ensure transparent and efficient candidate selection.

---

## 📌 About The Project

**ExpertHire** is designed to streamline and modernize the hiring workflow.

Instead of relying only on resume screening or fully automated AI decisions, our platform ensures:

- ✅ AI-assisted evaluation  
- ✅ Human verification & control  
- ✅ Structured assessment process  
- ✅ Transparent scoring system  

The system allows **Admins (Evaluators)** to post jobs with evaluation parameters, and **Candidates (Students)** to apply, get screened, and participate in AI-generated assessments.

---

# 🏗️ Complete Workflow

---

## 🏠 1️⃣ Home Page (Public View)

- Users can view multiple job cards.
- Each card displays:
  - Job Role
  - Job Description
  - Apply Button

When clicked:
- Full job details are displayed.
- Users can apply by uploading their resume.

⚠️ **Important:**  
Evaluation parameters like keywords and scoring logic are defined by Admin but are **not exposed publicly**.

---

## 👨‍💼 2️⃣ Admin Job Posting

Admins (Evaluators) can:

- Create job roles  
- Add job description  
- Define preferred keywords  
- Define skill weightage  
- Set evaluation criteria  

These parameters are used internally for AI evaluation only.

---

# 🤖 3️⃣ AI Resume Screening (Gemini Powered)

Once a user applies:

### 📥 Input to Gemini:
- Job role  
- Job description  
- Preferred keywords (defined by Admin)  
- Extracted resume text  

### 🔍 What Gemini Does:
- Extracts and analyzes resume content  
- Matches keywords  
- Matches skills relevance  
- Evaluates conceptual alignment with job role  
- Scores candidates based on relevance  

### 📊 Output Generated:
- Matching score  
- Skill alignment score  
- Keyword relevance score  
- Reasoning for eligibility  
- Strengths & weak areas  
- Conceptual understanding summary  

All results are visible only in the **Admin Dashboard**.

---

# 🧑‍💻 4️⃣ Admin Dashboard – AI + Human Control

Admins can:

- View all applicants  
- See AI-generated insights  
- See resume  
- See evaluation breakdown  
- Manually approve / reject candidates  

💡 We do NOT give full control to AI.

Final decision always includes human verification.

Options available:

- ✅ Move to Next Round  
- ❌ Reject  
- 🔍 Re-evaluate manually  

---

# 🎤 5️⃣ Assessment Round (Main USP)

Candidates moved to next round will see:

> 📝 “Start Assessment” button

---

## ⚙️ How It Works

Using Gemini API:

- 10 questions are generated dynamically based on:
  - Job role  
  - Job description  
  - Required skills  

### ⏳ Question Flow

1. Question appears  
2. 15 seconds reading time  
3. Question disappears  
4. Candidate clicks “Start Recording”  
5. Candidate speaks answer  

---

# 🎙️ Speech-to-Text Engine

We use **Web Speech API** (browser-based speech recognition).

### Features:
- Real-time transcription  
- Language selection  
- Transcript capture  
- Word & character count  

---

# 🧠 AI-Based Answer Evaluation (Gemini Powered)

After transcription:

Gemini evaluates responses on:

## 📊 Evaluation Parameters

- ✅ Relevance to Question  
- 🧠 Conceptual Depth  
- 🗣️ Clarity of Explanation  
- 📚 Technical Accuracy  
- 🔁 Filler Words Count  
- ⏳ Pauses / Gaps Detection  
- 🎯 Structured Thinking  
- 🧩 Practical Examples Usage  

---

## 📈 Scoring System

Each answer is scored individually.

Final evaluation includes:

- Average Score  
- Confidence Score  
- Communication Score  
- Technical Depth Score  
- Final Recommendation (Qualified / Rejected)  

---

# 🏁 6️⃣ Final Result Section

After assessment:

Two categories are shown to Admin:

- ❌ Rejected  
- ✅ Qualified  

Admin can:

- Review detailed breakdown  
- Override AI decision  
- Move candidate between categories  
- Finalize selection  

---

# 🎉 7️⃣ Hiring Stage

Admin sees:

🟢 “Hire Now” button  

When clicked:

- Candidate receives selection notification  
- Status updates in dashboard  
- Email/notification triggered (if integrated)  

---

# 🧩 Tech Stack

## 🖥️ Frontend
- Next.js (App Router)  
- React  
- Tailwind CSS  

## ⚙️ Backend
- Node.js  
- Express.js  
- MongoDB  

## 🤖 AI Integration
- Gemini API  
  - Resume screening  
  - Question generation  
  - Answer evaluation  

## 🎤 Speech Recognition
- Web Speech API  

---

# 🔐 Core Design Philosophy

- AI assists, Humans decide  
- Transparent scoring system  
- Structured hiring pipeline  
- No blind automation  
- Controlled evaluation parameters (hidden from candidates)  

---

# 📂 System Architecture Overview

1. User applies → Resume uploaded  
2. Resume text extracted  
3. Gemini ranks & scores  
4. Admin reviews  
5. Selected → Assessment Round  
6. Speech-to-text transcription  
7. Gemini evaluates answers  
8. Final ranking  
9. Admin final approval  
10. Hiring confirmation  

---

# 🧪 Browser Support (Assessment Module)

### ✅ Supported:
- Google Chrome (Desktop)  
- Chromium-based Edge  

### ❌ Not Supported:
- Firefox  
- Safari  
- Most mobile browsers  

---

# 📈 Future Enhancements

- Video-based proctoring  
- Real-time emotion analysis  
- AI plagiarism detection  
- Auto-generated interview summary  
- Analytics dashboard for companies  

---

# 📜 License

This project is licensed under the MIT License.

---

# 💡 Why ExpertHire?

Because hiring should be:

✔ Structured  
✔ Transparent  
✔ Efficient  
✔ Human-controlled  
✔ AI-enhanced  
