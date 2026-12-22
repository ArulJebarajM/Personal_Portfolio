# Personal Portfolio Website

A responsive personal portfolio website built with **React.js**, **Vite**, and **Tailwind CSS**. It showcases my profile, technical skills, projects, education, and contact information in a modern interface.

## Features

- **Home:** Introduction and developer profile.
- **About:** Personal summary and resume download link.
- **Skills:** Technical skills grouped by category.
- **Projects:** Project descriptions, technologies, features, and links.
- **Education:** Academic background and relevant coursework.
- **Contact:** Contact details, social links, and a message form.
- Responsive navigation for desktop and mobile screens.
- Smooth animations and scroll-based effects using Framer Motion.
- Toast notifications for contact form feedback.
- Email sending and auto-reply integration using EmailJS (requires configuration).

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Building the user interface with reusable components |
| Vite | Development server and production build tool |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | UI animations and transitions |
| React Icons | Icons |
| React Hot Toast | Success and error notifications |
| EmailJS | Sending contact form messages and auto-replies |
| React Router | Client-side routing setup |

## Project Structure

```text
Personal_Portfolio-main/
├── public/
│   ├── Projects/              # Project preview images
│   └── resume.pdf             # Downloadable resume
├── src/
│   ├── assets/                # Profile image and other imported assets
│   ├── components/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── Projects.jsx
│   │   └── skills.jsx
│   ├── data/
│   │   ├── contact.js
│   │   ├── education.js
│   │   ├── NavLinks.jsx
│   │   └── projects.js
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## Prerequisites

Install the following before running the project:

- [Node.js](https://nodejs.org/) (use a version compatible with the installed Vite version)
- npm (included with Node.js)
- A code editor such as Visual Studio Code

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/ArulJebarajM/Personal_Portfolio.git
   ```

2. Move into the project directory:

   ```bash
   cd Personal_Portfolio
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL shown in the terminal (usually `http://localhost:5173`).

## EmailJS Configuration

The contact form uses EmailJS to send a visitor's message and an automatic reply. To enable it:

1. Create an account at [EmailJS](https://www.emailjs.com/).
2. Configure an email service and the two email templates used by the application:
   - A contact-message template with the form fields `user_name`, `user_email`, `subject`, and `message`.
   - An auto-reply template that uses `user_name` and `user_email`.
3. Create a `.env` file in the project root (the same folder as `package.json`).
4. Add the following variables using the values from your EmailJS account:

   ```env
   VITE_EMAILJS_SERVICE_ID=your_service_id
   VITE_EMAILJS_TEMPLATE_ID=your_contact_template_id
   VITE_EMAILJS_AUTOREPLY_TEMPLATE_ID=your_autoreply_template_id
   VITE_EMAILJS_PUBLIC_KEY=your_public_key
   ```

5. Save the file and restart the development server.



## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the local development server |
| `npm run build` | Creates an optimized production build in `dist/` |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint checks |

To create and preview a production build:

```bash
npm run build
npm run preview
```



## Author

**Arul Jebaraj M**  
 MERN Stack Developer

- GitHub: [ArulJebarajM](https://github.com/ArulJebarajM)
- LinkedIn: [Connect on LinkedIn](https://linkedin.com/in/arul-jebaraj-m-94514b414)
- Email: arul40083@gmail.com

---

