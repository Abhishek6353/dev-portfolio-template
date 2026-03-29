# Modern React Portfolio Template

A modern, responsive portfolio website built with React, TypeScript, and Tailwind CSS. Features smooth animations, dark/light mode toggle, and a professional design.

## 🚀 Features

- **Modern Design**: Clean, professional layout with smooth animations
- **Responsive**: Fully responsive design that works on all devices
- **Dark/Light Mode**: Toggle between dark and light themes
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **Fast Performance**: Optimized for speed and SEO
- **Accessible**: Built with accessibility best practices

## 🛠️ Tech Stack

- **Frontend**: React 18, TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Build Tool**: Vite
- **Package Manager**: npm

## 🎨 Customization

This portfolio is designed to be easily "forkable". You can update all your personal details, SEO metadata, experience, and projects in a **single file**.

### 1. Update Portfolio Data
Modify the following file with your information:
- **Main Config**: `src/data/portfolio.ts`

In this file, you can change:
- **Personal Info**: Name, title, subtitle, email, phone, location, social links, and resume path.
- **SEO Metadata**: Page title, description, keywords, site URL, and favicon.
- **Experience**: Add/edit/remove work history.
- **Projects**: Add/edit/remove showcased projects.
- **Skills**: List your core competencies.

### 2. Profile Photo
Replace `public/user.png` with your own photo to update the profile picture across the site.

### 3. Favicon
Replace `public/abhi_favicon.svg` with your own SVG favicon.

---

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── SEO.tsx         # Dynamic SEO & Title management
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── About.tsx       # About section
│   ├── Experience.tsx  # Work experience timeline
│   ├── Projects.tsx    # Projects showcase
│   ├── Contact.tsx     # Contact form
│   └── Footer.tsx      # Footer
├── data/
│   └── portfolio.ts    # THE ONLY FILE YOU NEED TO EDIT
├── contexts/           # React contexts
│   └── ThemeContext.tsx # Dark/light mode context
├── main.tsx           # App entry point
├── App.tsx            # Main App component
└── index.css          # Global styles
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (v8 or higher)

### Installation

1. Clone the repository
2. Install dependencies:
```bash
npm install
```
3. Start the development server:
```bash
npm run dev
```

### Environment Variables

To keep your personal contact information (email/phone) private in the public repository, create a `.env` file in the root directory and add your details. You can use `.env.example` as a template:

```bash
cp .env.example .env
```

Edit the `.env` file:
```env
VITE_PERSONAL_EMAIL=your.email@example.com
VITE_PERSONAL_PHONE=+91 00000 00000
```

---

## 📄 License

This project is licensed under the MIT License.

## 🤝 Contributing

Feel free to fork this repo and make it your own!

---

Made with ❤️ for the Developer Community