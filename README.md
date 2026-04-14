# AI News Summarizer Frontend

A React frontend for the AI News Summarizer application.

## Features

- ✨ Create articles with title and content
- 📖 View all articles in a list
- 🤖 Generate AI-powered summaries for articles
- 📋 Display summaries with key points

## Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Backend running at `http://127.0.0.1:8000`

### Installation

1. **Install dependencies:**

```bash
npm install
```

2. **Start the development server:**

```bash
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── App.js              # Main app component
├── api.js              # Axios API client
├── index.js            # Entry point
├── index.css           # Global styles
└── components/
    ├── ArticleForm.js  # Create article form
    ├── ArticleList.js  # Display articles
    └── SummaryBox.js   # Modal for summary display
public/
├── index.html          # HTML template
```

## Usage

1. **Create an Article:**
   - Enter title and content
   - Click "Create Article"
   - Article will appear in the list

2. **Summarize an Article:**
   - Click "Summarize" button on any article
   - Wait for the summary to generate
   - Summary will appear in a modal with key points

3. **Close Summary:**
   - Click "OK" or the × button to close the summary modal

## API Connection

The frontend connects to the FastAPI backend at `http://127.0.0.1:8000`

Endpoints used:
- `POST /articles` - Create a new article
- `GET /articles` - Fetch all articles
- `POST /summarize` - Generate a summary

## Styling

The frontend uses inline styles for simplicity. Components are responsive and display well on different screen sizes.

## Error Handling

- API errors are logged to the console
- User-friendly error messages are displayed
- Loading states indicate when operations are in progress

## Building for Production

```bash
npm run build
```

The build folder contains an optimized production build.

## Troubleshooting

### Backend Connection Failed

Make sure the FastAPI backend is running at `http://127.0.0.1:8000`:

```bash
# From the backend directory
uvicorn app.main:app --reload
```

### CORS Issues

If you see CORS errors, ensure the backend includes CORS middleware. You can add this to `app/main.py`:

```python
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```
