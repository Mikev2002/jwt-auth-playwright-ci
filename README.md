#  JWT Auth App with Playwright Tests

This project is a simple authentication system using **FastAPI**, **SQLite**, and **Vanilla JavaScript Frontend**, with **Playwright** end-to-end tests.

---

##  Features

-  User Registration (email, password, confirm password)
-  Password hashing using `passlib`
-  Login with email & password
-  Frontend validation and error messages
-  Playwright E2E tests for auth flow

---

##  Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/jwt-auth-playwright-ci.git
cd jwt-auth-playwright-ci


Backend Setup (FastAPI)

Create a virtual environment and install dependencies:

python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

pip install -r requirements.txt

uvicorn main:app --reload


Frontend Setup

Start a static server for the frontend (in the project root):

npx serve frontend -l 8001


✅ Open in browser: http://localhost:8001/register.html


. Run Playwright Tests

Install Playwright (if not done already):

npx playwright install


Then run the tests:

npx playwright test




Test Cases Covered

- successful registration

- Registration fails with short password

- Successful login

- Login fails with wrong password

Test results will be shown in the terminal and saved in the test-results/ folder.