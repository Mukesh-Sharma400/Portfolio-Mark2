// Single source of truth for personal details, navigation and social links.
// Edit values here and every page/component that uses them updates together.

import profilePicture from "#/profile-picture.webp";

export const profile = {
  name: "Mukesh Sharma",
  title: "Full Stack Developer",
  role: "FULL STACK DEVELOPER", // shown under the name
  photo: profilePicture,
  availability: "Available for Work",
  location: "Navi Mumbai, India",
  email: "mksh400@gmail.com",
  phone: "+917021739604",
  phoneDisplay: "+91 7021739604",
  siteUrl: "https://mukesh-sharma.vercel.app",
  resumeUrl:
    "https://drive.google.com/file/d/1xxDSjREuSkkyRuOtyuRyTUZMYkhbp4RB/view?usp=sharing",
  mapEmbedUrl:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d24866.562752799404!2d72.98647896047301!3d19.126320510200138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7c0ae08fd4fcb%3A0xeb29360c730e957f!2sGhansoli%2C%20Navi%20Mumbai%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1707053510196!5m2!1sen!2sin",
  twitterHandle: "@mukesh_sharma36",
  description:
    "Experienced Full stack developer specializing in creating robust and scalable web applications. Passionate about delivering high-quality solutions to meet client needs.",
};

// Search engine and link preview metadata
export const seo = {
  ogImage: "/assets/og-image.jpg",
  keywords: [
    "Full Stack Developer",
    "Front End Developer",
    "Back End Developer",
    "Web Developer",
    "MongoDB",
    "ExpressJS",
    "ReactJS",
    "NodeJS",
  ],
};

export const routes = [
  { path: "/", label: "Home" },
  { path: "/about", label: "About" },
  { path: "/projects", label: "Projects" },
  { path: "/education", label: "Education" },
  { path: "/experience", label: "Experience" },
  { path: "/testimonials", label: "Testimonials" },
  { path: "/contact", label: "Contact" },
];

export const socialLinks = [
  {
    className: "bi bi-github",
    href: "https://github.com/Mukesh-Sharma400",
    tooltip: "GitHub",
    ariaLabel: "GitHub",
  },
  {
    className: "bi bi-linkedin",
    href: "https://www.linkedin.com/in/mukesh-sharma-dev",
    tooltip: "LinkedIn",
    ariaLabel: "LinkedIn",
  },
  {
    className: "bi bi-twitter-x",
    href: "https://twitter.com/mukesh_sharma36",
    tooltip: "Twitter / X",
    ariaLabel: "Twitter / X",
  },
  {
    className: "bi bi-facebook",
    href: "https://www.facebook.com/MukeshSharma400",
    tooltip: "Facebook",
    ariaLabel: "Facebook",
  },
  {
    className: "bi bi-instagram",
    href: "https://www.instagram.com/mukesh_sharma400",
    tooltip: "Instagram",
    ariaLabel: "Instagram",
  },
  {
    className: "bi bi-threads",
    href: "https://www.threads.net/mukesh_sharma400",
    tooltip: "Threads",
    ariaLabel: "Threads",
  },
];
