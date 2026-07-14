# Centre of Excellence — Assessment Portal

Professional, modern web interface for administering and taking assessments.

## Overview

This project is a client-side web application designed to manage exams, interviews, and user roles for a Centre of Excellence. It provides responsive admin and user dashboards, exam and interview workflows, and utilities for uploading marks and managing content.

## Key Features

- Role-based dashboards for Admins, Examiners, Interns, and Super Admins
- Responsive UI built with Bootstrap and custom styles
- Pages for creating and listing jobs, exams, and interviews
- Simple authentication pages for login and signup
- Utilities for uploading exam and interview marks

## Technologies

- HTML5, CSS3, JavaScript
- Bootstrap 5
- jQuery 3.7.1

## Installation

1. Clone or download the repository to a local folder.
2. Open the project folder in your browser or a static file server.

Example (serve with Python):

```bash
python -m http.server 8000
# then open http://localhost:8000 in your browser
```

## Usage

- Navigate to the relevant HTML page for the desired role or function (e.g., `dashboard-admin.html`, `exams.html`).
- Use the `login.html` and `signup.html` pages to authenticate users.
- Admins can manage content via `manage-content.html` and upload marks with `upload-exam-marks.html` / `upload-interview-marks.html`.

## Project Structure

- `css/` — Bootstrap and custom styles
- `js/` — Third-party libraries and `custom.js` for project-specific scripts
- `images/` — Static assets
- Root HTML files — Core pages (dashboards, exams, interviews, jobs, auth, management)

Example important files:

- `login.html`, `signup.html` — Authentication
- `dashboard-admin.html`, `dashboard-examiner.html` — Role dashboards
- `exams.html`, `interviews.html` — Assessment flows

## Contributing

Contributions are welcome. To contribute:

1. Fork the repository.
2. Create a feature branch: `git checkout -b feature/name`.
3. Commit your changes and open a pull request with a clear description.

## Customization Tips

- To update styles, edit `css/style.css` and replace or extend Bootstrap variables.
- Add JS behaviors in `js/custom.js` and keep third-party libs separate.

## License

Include your preferred license here (e.g., MIT). If you need, I can add a license file.

## Contact

For questions or support, open an issue or contact the project maintainer.
