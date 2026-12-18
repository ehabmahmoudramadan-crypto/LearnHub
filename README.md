# LearnHub

A multi-page learning platform front end: browse courses by category, read the forum, and follow progress in a student dashboard.

**[Live demo](https://ehabmahmoudramadan-crypto.github.io/LearnHub/)**

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Home: featured courses, categories, testimonials |
| `courses.html` | Course catalogue |
| `forum.html` | Discussion threads |
| `dashboard.html` | Student dashboard, with tabs for my courses and progress |
| `login.html` | Sign in |
| `register.html` | Sign up |

## Tech

- HTML, CSS and vanilla JavaScript
- Tailwind CSS (CDN build)
- Font Awesome
- Courses, instructors and forum posts loaded from local JSON in `data/`
- Sign-in handled in the browser with `localStorage`

## Running it

Serve the folder, because the course data is loaded with `fetch()`:

```bash
python3 -m http.server 8000
```

Opening `index.html` straight from disk will show the page but not the course data.

## Honest note

There is no backend. Accounts live in `localStorage`, and the courses, instructors and forum posts are demo JSON. This is the interface and the flows, not a working learning platform.
