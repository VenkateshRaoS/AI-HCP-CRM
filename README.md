# AI-First CRM for Healthcare Professionals (HCP)

## Project Overview

AI-First CRM for Healthcare Professionals (HCP) is an intelligent Customer Relationship Management system that helps pharmaceutical representatives record and manage interactions with healthcare professionals. The application uses AI to analyze meeting notes, extract important information, automatically populate CRM fields, and store the interaction details in a PostgreSQL database.

---

## Features

- AI-powered interaction analysis using Groq LLM
- Automatic extraction of:
  - HCP Name
  - Discussion Topic
  - Materials Shared
  - Follow-up Actions
- Auto-fill CRM interaction form
- Save interaction details to PostgreSQL
- Modern React-based user interface
- FastAPI backend REST APIs
- LangGraph workflow integration
- PostgreSQL database integration

---

## Technologies Used

### Frontend
- React.js
- Material UI (MUI)
- Axios

### Backend
- FastAPI
- Python
- SQLAlchemy
- PostgreSQL
- Groq API
- LangGraph

---

## Project Structure

```
AI-HCP-CRM
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── database
│   ├── models
│   ├── routes
│   ├── main.py
│   ├── groq_service.py
│   ├── langgraph_flow.py
│   └── requirements.txt
│
└── README.md
```

---

## Installation

### Clone Repository

```bash
git clone https://github.com/VenkateshRaoS/AI-HCP-CRM.git
```

Move into the project directory:

```bash
cd AI-HCP-CRM
```

---

## Backend Setup

Create a virtual environment:

```bash
python -m venv venv
```

Activate the virtual environment:

Windows

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create a `.env` file inside the backend folder:

```env
GROQ_API_KEY=YOUR_GROQ_API_KEY
```

Run the backend:

```bash
python -m uvicorn main:app --reload
```

---

## Frontend Setup

Move to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run the React application:

```bash
npm run dev
```

---

## Database

Database: PostgreSQL

Database Name:

```
ai_hcp_crm
```

Table:

```
interactions
```

---

## API Endpoints

### Analyze Interaction

```
POST /analyze
```

Analyzes meeting notes using AI and returns structured information.

### Save Interaction

```
POST /save
```

Stores interaction details into the PostgreSQL database.

---

## Workflow

```
Healthcare Meeting Notes
          │
          ▼
      React Frontend
          │
          ▼
      FastAPI Backend
          │
          ▼
      Groq AI Analysis
          │
          ▼
 Structured JSON Output
          │
          ▼
 Auto-fill CRM Form
          │
          ▼
 Save to PostgreSQL
```

---

## Future Enhancements

- User Authentication
- Dashboard Analytics
- Interaction History
- File Upload Support
- PDF Report Generation
- Email Notifications
- Advanced AI Recommendations

---

## Author

**Venkatesh Rao S**

GitHub:
https://github.com/VenkateshRaoS

---

## License

This project is developed for educational and learning purposes.
