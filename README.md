# ◈ ResumeForge — Hybrid Resume Builder
### C++ · Node.js · HTML/CSS/JS

A production-grade resume builder using a hybrid architecture:
C++ handles the core logic, Node.js bridges frontend and C++, and a modern HTML/CSS/JS UI delivers the experience.

---

## 📁 Project Structure

```
resume_builder/
├── cpp/
│   ├── resume_builder.cpp     ← C++ OOP engine (main logic)
│   └── resume_output.json     ← Generated output (auto-created)
│
├── server/
│   └── server.js              ← Node.js Express backend
│
├── public/
│   ├── index.html             ← Frontend UI
│   ├── style.css              ← Styling (3 templates)
│   └── app.js                 ← JS logic & API integration
│
├── package.json               ← Node.js dependencies
└── README.md
```

---

## ⚡ Quick Start

### Step 1 — Compile the C++ Program

**Linux / macOS:**
```bash
g++ -std=c++17 -o cpp/resume_builder cpp/resume_builder.cpp
```

**Windows (MinGW):**
```bash
g++ -std=c++17 -o cpp/resume_builder.exe cpp/resume_builder.cpp
```
> Update `CPP_EXECUTABLE` in `server/server.js` to `resume_builder.exe` on Windows.

**Verify compilation:**
```bash
echo '{"name":"Test","email":"a@b.com","phone":"123","summary":"Test","template":"classic","education":[{"degree":"B.Tech","institution":"PTU","year":"2024","grade":"9.0"}],"experience":[],"skills":["C++"]}' | ./cpp/resume_builder
```
You should see JSON output in the terminal.

---

### Step 2 — Install Node.js Dependencies

```bash
npm install
```

---

### Step 3 — Run the Server

```bash
npm start
```

For development (auto-reload):
```bash
npm run dev
```

---

### Step 4 — Open the App

```
http://localhost:3000
```

---

## 🔗 Integration Flow

```
User fills form (Frontend HTML)
        ↓
POST /generate-resume (Node.js Express)
        ↓
Spawns C++ process via child_process.spawn()
        ↓
JSON piped via stdin → C++ processes → JSON to stdout
        ↓
Node.js parses stdout → sends API response
        ↓
Frontend renders styled resume preview
        ↓
Download as PDF (window.print())
```

---

## 🛠️ API Endpoints

| Method | Route               | Description                        |
|--------|---------------------|------------------------------------|
| POST   | `/generate-resume`  | Send form data → get resume JSON   |
| GET    | `/resume`           | Fetch last saved resume from file  |
| GET    | `/`                 | Serve the frontend HTML            |

### POST `/generate-resume` — Request Body

```json
{
  "name":     "Arjun Sharma",
  "email":    "arjun@example.com",
  "phone":    "+91 98765 43210",
  "address":  "Ludhiana, Punjab",
  "linkedin": "linkedin.com/in/arjun",
  "summary":  "Computer Science engineer with expertise in C++ and web development.",
  "template": "classic",
  "education": [
    {
      "degree":      "B.Tech Computer Science",
      "institution": "Punjab Technical University",
      "year":        "2020 – 2024",
      "grade":       "8.5 CGPA"
    }
  ],
  "experience": [
    {
      "jobTitle":    "Software Engineer Intern",
      "company":     "Infosys Ltd.",
      "duration":    "June 2023 – August 2023",
      "description": "Built REST APIs, improved query performance by 30%."
    }
  ],
  "skills": ["C++", "Python", "Node.js", "Git"]
}
```

---

## 🎨 Resume Templates

| Template  | Description                                     |
|-----------|-------------------------------------------------|
| `classic` | Dark navy header, gold accents, serif display   |
| `modern`  | Two-column layout with violet sidebar           |
| `minimal` | Clean editorial design with teal accent line    |

---

## 🧠 C++ OOP Design

| Class        | Responsibility                        |
|--------------|---------------------------------------|
| `User`       | Personal info — name, email, phone... |
| `Education`  | Degree, institution, year, grade      |
| `Experience` | Job title, company, duration, desc    |
| `Resume`     | Aggregates all, generates JSON output |

**Key concepts used:**
- Encapsulation (private members, public getters/setters)
- Composition (Resume contains User, Education[], Experience[])
- File handling (`std::ofstream` → saves `resume_output.json`)
- stdin/stdout communication with Node.js
- Custom JSON serialization (no external libraries)

---

## 📦 Dependencies

**Node.js:**
- `express` — HTTP server framework
- `cors` — Cross-origin resource sharing
- `nodemon` — Dev auto-reload (optional)

**C++:**
- Standard library only (no external dependencies)

**Frontend:**
- Vanilla JS — no framework
- Google Fonts (Playfair Display, DM Sans, DM Mono)

---

## 🎓 For Viva / Portfolio

### OOP Concepts Demonstrated
- **Classes** — User, Education, Experience, Resume
- **Encapsulation** — private data, public methods
- **Composition** — Resume aggregates all other classes
- **Abstraction** — `toJSON()` hides internal structure

### Systems Concepts Demonstrated
- **IPC** (Inter-Process Communication) — Node.js ↔ C++ via stdin/stdout
- **REST API design** — proper HTTP methods and status codes
- **File I/O** — C++ reads stdin, writes to JSON file
- **Error handling** — at every layer (C++, Node.js, Frontend)

### Frontend Concepts Demonstrated
- **Dynamic DOM** — add/remove education/experience entries
- **Live preview** — real-time resume rendering
- **Input validation** — client-side + server-side
- **Responsive design** — works on mobile and desktop

---

## 🐛 Troubleshooting

**"C++ executable not found"**
→ Run the compile command in Step 1.

**"Failed to fetch" or network error**
→ Make sure `npm start` is running on port 3000.
→ The app still works in preview-only mode without the server.

**Port already in use**
```bash
PORT=4000 npm start
```

**Windows path issue**
→ In `server.js`, change `resume_builder` to `resume_builder.exe`

---

## 📄 License
MIT — Free for academic and commercial use.
