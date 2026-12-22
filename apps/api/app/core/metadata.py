"""Static metadata shown in the auto-generated API docs (/docs and /redoc)."""

APP_TITLE = "ETS API"
APP_VERSION = "0.1.0"  # keep in sync with pyproject.toml
APP_SUMMARY = "AI-powered job post vs CV matching."

APP_DESCRIPTION = """
**ETS (Employment Targeting System)** helps job seekers decide fast whether a job post is worth
their time.

Send a job post and a candidate's CV, and the API returns a **smash or pass** verdict with a match
score, matching and missing skills, and red flags such as unrealistic requirements
(for example, "20 years of experience building in MCPs").

## How it works
1. The candidate signs up and uploads a CV on the ETS web app.
2. The browser extension sends the job post text to this API.
3. An LLM compares the job with the CV and returns a structured verdict.

## Project status
Early development (alpha). Endpoints and response formats may change between versions.

## Links
- [Source code](https://github.com/fifolio/ETS)
- [Report an issue](https://github.com/fifolio/ETS/issues)

Open source under the MIT license.
"""

CONTACT = {
    "name": "Firas Dabbabi",
    "url": "https://www.linkedin.com/in/fifolio",
}

LICENSE_INFO = {
    "name": "MIT",
    "identifier": "MIT",
    "url": "https://github.com/fifolio/ETS/blob/main/LICENSE",
}

SERVERS = [
    {"url": "http://127.0.0.1:8000", "description": "Local development"},
    # Add the production URL here after deployment
]

TAGS_METADATA = [
    {
        "name": "health",
        "description": "Service status checks, \\ used by hosting platforms and monitoring.",
    },
    {
        "name": "analyze",
        "description": "Analyze a candidate's CV against a job post and \\ "
        "return a structured verdict.",
    },
    {"name": "cv", "description": "Upload and check the logged-in user's CV."},
    {"name": "onboarding", "description": "Account setup progress."},
    {"name": "feedback", "description": "Testimonials and  private suggestions from users."},
    {"name": "testimonials", "description": "Approved testimonials for the public landing page."},
    {"name": "account", "description": "Delete your account and all your data."},
    {"name": "catalog", "description": "Industries and jobs with hourly rates (public)."},
    {"name": "stats", "description": "Public totals for the landing page."},
    {"name": "extensions", "description": "Browser extension installs linked to an account."},
    {"name": "plans", "description": "Plans and their limits (public)."},
    {"name": "subscription", "description": "Upgrade to a paid plan."},
    {"name": "job-boards", "description": "Job boards the extension may read."},
    {
        "name": "preferences",
        "description": "Theme and language, for the web app and the extension.",
    },
    {"name": "credits", "description": "The user's credit balance."},
    {"name": "payments", "description": "Your payment history."},
    {"name": "notifications", "description": "Your recent account notifications."},
    {"name": "help", "description": "Open and follow help requests."},
    {"name": "extension-auth", "description": "Log in from the browser extension."},
    {
        "name": "evaluations",
        "description": "Look up a stored evaluation without spending a credit.",
    },
]
