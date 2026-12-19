# 🚗 APPSC AMVI Master Preparation & CBT Portal
### Andhra Pradesh Assistant Motor Vehicle Inspectors in A.P. Transport Subordinate Service
**Preparation portal for Paper-I and Paper-II syllabus in APPSC Notification 36/2026**

---

## 📌 Executive Summary

This portal is a full-featured, responsive, production-ready interactive web application designed specifically for aspirants preparing for the **Assistant Motor Vehicle Inspector (AMVI)** recruitment in the **A.P. Transport Subordinate Service** conducted by the **Andhra Pradesh Public Service Commission (APPSC)**.

It is architected to run immediately in your local environment, while also coming pre-configured with Docker and Kubernetes manifests for seamless deployment to production Kubernetes clusters and custom domains.

---

## 🌟 Key Features & Tabs

### 1. 📋 Job Overview & Exam Patterns
- **Role:** Assistant Motor Vehicle Inspector (Executive Cadre), A.P. Transport Subordinate Service.
- **Pay Scale:** ₹48,440 – ₹1,37,220 (Revised Pay Scales RPS 2022).
- **Educational Qualifications:** Degree in Mechanical / Automobile Engineering OR Diploma in Automobile Engineering (DAE) from State Board of Technical Education and Training (SBTET), AP.
- **Driving License & Experience:** Motor Driving License, at least 3 years' motor-vehicle driving experience (2 years may be accepted if 3-year candidates are unavailable), and Heavy Transport Vehicle endorsement. Women holding only an LMV license must obtain the HTV endorsement within 2 years of joining.
- **Age:** 21–36 years as on 01/07/2026. Physical requirements, if any, are to be specified in the detailed notification.
- **Exam Pattern (CBRT):** 300 Questions, 450 Marks, 300 Minutes.
  - **Paper-I:** General Studies & Mental Ability (150 Qs, 150 Marks, Degree Standard).
  - **Paper-II:** Automobile Engineering (150 Qs, 300 Marks, Diploma Standard).
  - **Negative Marking:** One-third of the marks for each question (Paper-I: 1/3 mark; Paper-II: 2/3 mark).
  - **CPT:** Separate 60-minute, 100-mark practical Office Automation test; qualifying marks are 30 for SC/ST/PBD, 35 for BC, and 40 for OC.

### 2. 📚 Paper-I Syllabus (General Studies & Mental Ability)
- Mirrors the notification's 10 syllabus areas: current events; science/technology/IT; history; geography; polity/governance; economy/planning; sustainable development/environment; disaster management and Remote Sensing/GIS; reasoning; data analysis/statistics.
- **Interactive checklist:** Progress is saved locally in the browser. Each official area includes a video search, Simple, Medium, In-depth, Previous Model, and Model-style tests. Search links return YouTube results; they are not individually vetted videos.
- Each Paper-I topic has 100 core questions plus related questions from the repository's year-style model sets. Simple uses the fixed core sample; Medium includes matching model-set questions and fills from the topic bank; In-depth rotates across the expanded bank; Previous Model contains only questions matched from the model sets; Model-style contains new, original topic-focused practice inspired by the repository's patterns. Model sets are not verified APPSC past papers, and difficulty labels are not independently validated.
- Model-style includes one new analogue per matched question (474 across 32 topics) and 10 general Paper-II questions for the one topic with no model-set match. These are original practice questions, not claims about past-paper content.

### 3. ⚙️ Paper-II Syllabus (Automobile Engineering)
- Mirrors the notification's 23 listed topics, from thermodynamics and engine systems to emissions, tyres, materials, and instrumentation.
- Motor Vehicles Act notes remain supplementary; the supplied brief does not list them as Paper-II syllabus topics.
- Each Paper-II topic uses the same core bank and five test modes as Paper-I. The number of Previous Model matches varies by topic; their presence does not verify that they appeared in an official AMVI paper. Model-style questions are original practice, not verified historical questions.

### 4. 📑 Model Sets
- The 2023-, 2019-, and 2012-style sets are practice material and are **not verified official APPSC papers**. Topic-wise weightages are not specified in the supplied brief notification.

### 5. ✍️ Model Exams Simulator (Computer Based Test - CBRT)
- Real-world simulation matching the APPSC online exam screen:
  - **Model Exam 1:** Paper-I Full Test (General Studies & Mental Ability)
  - **Model Exam 2:** Paper-II Full Test (Automobile Engineering / Mechanical)
  - **Model Exam 3:** Combined Grand Mock Test (Paper-I + Paper-II)
- **Smart Dynamic Practice:** Separate 150-question Paper-I and Paper-II tests; each attempt prioritizes previously missed questions, then unseen questions.
- Live countdown timer with low-time visual alerts.
- APPSC 5-state Question Palette:
  - 🟢 Green: Answered
  - 🔴 Red: Not Answered
  - 🟣 Purple: Marked for Review
  - 🟠 Orange: Answered & Marked for Review
  - ⚪ Gray: Not Visited
- Standard exam actions: *Save & Next*, *Clear Response*, *Mark for Review & Next*, *Previous*, and *Submit Exam*.

### 6. 📊 Exam Results & Dual-Language Explanations (English + Telugu)
- **Automatic Scorecard:** Paper-I questions score +1; Paper-II questions score +2; each wrong answer loses one-third of that question's marks.
- **Date-based Exam History:** The latest 25 completed attempts are saved in the current browser and grouped by date. Missed questions can be reopened later with the correct answer highlighted; history is not synced between devices.
- **Bilingual Questions & Solutions:** A persistent header selector displays question stems and answer choices in English, Telugu, or both. Both languages are shown by default, including in score review. Telugu question text is machine-translated and bundled locally; the portal does not call a translation service at runtime. Verify technical terms against authoritative references. Every question also features a comprehensive:
  - 📘 **English Explanation** (Technical reasoning, equations, constitutional articles).
  - 📙 **తెలుగు వివరణ (Telugu Explanation)** (Natural, clear Telugu with correct terminology).
- **Solution Filtering:** Filter by *All*, *Incorrect Only* (for high-yield mistake revision), *Correct*, or *Unattempted*.
- **Language Toggle:** Choose English + Telugu, English only, or Telugu only from the page header; the preference is saved locally.
- **Topic-pool validation:** Run `npm run test:topic-pools` to check per-topic counts, coverage balance, bilingual content, and dynamic-set rotation.

### 7. 💡 High-Yield Formula Cheat Sheet & MVA Rules
- Quick revision formulas for thermal efficiencies ($\eta_{otto}$, $\eta_{diesel}$), Brake Power, Simple Bending $(M/I = \sigma/y = E/R)$, Torsion $(T/J = \tau/r = G\theta/L)$, Steering Included Angle, and critical Motor Vehicles Act legal limits.

---

## 🚀 How to Run Locally

### Option 1: Direct Shell Launcher (Recommended)
Open your terminal in this directory and execute:
```bash
./run_local.sh
```
Then open your browser at: **`http://localhost:8080`**

### Option 2: Using Python 3
```bash
python3 -m http.server 8080
```
Open your browser at: **`http://localhost:8080`**

### Option 3: Using Node.js
```bash
npx serve -l 8080 .
# or
npm start
```

## 🌐 Free Hosting with GitHub Pages

This is a static website and can be deployed free with GitHub Pages.

1. Create a **public** GitHub repository for the project and push the site files to its `main` branch.
2. In the repository, open **Settings → Pages** and set the build/deployment source to **GitHub Actions**.
3. The included `.github/workflows/pages.yml` workflow deploys `index.html`, `css/`, and `js/` after each push to `main`. You can also start it from the repository's **Actions** tab with **Run workflow**.
4. When the deployment completes, open the URL shown in the workflow run or under **Settings → Pages**. It normally has the form `https://<github-user>.github.io/<repository-name>/`.

The workflow publishes only the website files; local scripts, Docker/Kubernetes files, and scratch content are not included in the Pages artifact.

---

## 🐳 Running with Docker Locally

To run with Docker:
```bash
# Build the container image
docker build -t appsc-amvi-portal:latest .

# Run the container
docker run -d -p 8080:80 --name amvi-portal appsc-amvi-portal:latest
```
Access at **`http://localhost:8080`**.

Using Docker Compose:
```bash
docker compose up -d
```

---

## ☸️ Deploying to Kubernetes Production Clusters & Custom Domain

Pre-configured Kubernetes manifests are provided inside the `k8s/` directory:

1. **Tag and push image to your container registry:**
   ```bash
   docker tag appsc-amvi-portal:latest your-registry.com/appsc-amvi-portal:v1.0.0
   docker push your-registry.com/appsc-amvi-portal:v1.0.0
   ```

2. **Update image and domain in manifests:**
   - In `k8s/deployment.yaml`, update `image: your-registry.com/appsc-amvi-portal:v1.0.0`.
   - In `k8s/ingress.yaml`, replace `amvi-prep.yourdomain.com` with your production domain or subdomain.

3. **Deploy to your Kubernetes cluster:**
   ```bash
   kubectl apply -f k8s/deployment.yaml
   kubectl apply -f k8s/service.yaml
   kubectl apply -f k8s/ingress.yaml
   ```

4. **Verify cluster status:**
   ```bash
   kubectl get pods -l app=appsc-amvi-portal
   kubectl get svc appsc-amvi-service
   kubectl get ingress appsc-amvi-ingress
   ```

---

## 📂 Project Structure

```
ap-break-ins-tool/
├── index.html              # Main Single Page Application interface
├── css/
│   └── styles.css          # Modern, responsive styles & CBRT UI layout
├── js/
│   ├── app.js              # UI controller, tab switching, events, solutions renderer
│   ├── examEngine.js       # CBRT test engine, timer, palette state & scoring logic
│   ├── questionBank.js     # Bilingual question bank with English & Telugu explanations
│   ├── syllabusData.js     # Shared app data and formula references
│   ├── officialSyllabus.js # Notification 36/2026 syllabus and exam-pattern alignment
│   ├── topicQuestionPoolsPaper1.js # 100 original questions for each Paper-I topic
│   ├── topicQuestionPoolsPaper2.js # 100 original questions for each Paper-II topic
│   └── questionTranslationsTe.js # Telugu translations for all questions and answer choices
├── k8s/
│   ├── deployment.yaml     # Kubernetes Deployment (2 replicas, health checks)
│   ├── service.yaml        # Kubernetes ClusterIP Service
│   └── ingress.yaml        # Kubernetes Ingress with TLS/SSL for custom domain
├── Dockerfile              # Lightweight Nginx Alpine production image
├── docker-compose.yml      # Local / containerized orchestration
├── nginx.conf              # Production Nginx config with gzip & caching
├── package.json            # Node.js project definition & scripts
├── run_local.sh            # One-click local runner script
└── README.md               # Complete documentation
```
