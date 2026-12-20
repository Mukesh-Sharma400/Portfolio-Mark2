// All projects, keyed by URL slug (/projects/<slug>).
// Leave out `live` or `source` when there is no link, and its button is hidden.
// The projects page lists them in this order; the home page shows `featuredProjectSlugs`.

import youtubeCloneThumbnail from "#/youtube-clone-thumbnail.webp";
import netflixCloneThumbnail from "#/netflix-clone-thumbnail.webp";
import memoriesWebappThumbnail from "#/memories-webapp-thumbnail.webp";
import ecommerceWebappThumbnail from "#/ecommerce-webapp-thumbnail.webp";
import dashboardWebappThumbnail from "#/dashboard-webapp-thumbnail.webp";
import mjInteriorThumbnail from "#/mj-interior-thumbnail.webp";
import primeVideoCloneThumbnail from "#/prime-video-clone-thumbnail.webp";
import socialNetworkThumbnail from "#/social-network-thumbnail.webp";
import sociopediaThumbnail from "#/sociopedia-thumbnail.webp";
import stackOverflowCloneThumbnail from "#/stack-overflow-clone-thumbnail.webp";
import opinionTradingLeagueThumbnail from "#/opinion-trading-league-thumbnail.webp";
import aarthRealtorThumbnail from "#/aarth-realtor-thumbnail.webp";
import visionHireSolutionsThumbnail from "#/vision-hire-solutions-thumbnail.webp";
import tjfMotionPicturesThumbnail from "#/tjf-motion-pictures-thumbnail.webp";
import vikasEnterprisesThumbnail from "#/vikas-enterprises-thumbnail.webp";
import movieFinderThumbnail from "#/movie-finder-thumbnail.webp";
import ageCalculatorThumbnail from "#/age-calculator-thumbnail.webp";
import multiStepFormThumbnail from "#/multi-step-form-thumbnail.webp";
import passwordGeneratorThumbnail from "#/password-generator-thumbnail.webp";
import taskTrackerThumbnail from "#/task-tracker-thumbnail.webp";
import powerPlayerThumbnail from "#/power-player-thumbnail.webp";
import npsMutualFundModuleThumbnail from "#/nps-mutual-fund-module-thumbnail.webp";

// Listed strongest first. The projects page shows them in this order.
export const projects = {
  "nps-mutual-fund-module": {
    name: "NPS & Mutual Fund Module",
    intro: "Valuefy Technologies Pvt Ltd",
    description:
      "These modules enable clients to manage investments efficiently, providing secure onboarding and transaction processing for NPS investors, while ensuring stable and compliant Mutual Fund operations through workflow improvements and bug fixes.",
    image: npsMutualFundModuleThumbnail,
    tech: ["node", "loopback", "oracle-sql"],
    timeline: "03/2025 - Present",
    related: ["opinion-trading-league", "social-network"],
  },
  "opinion-trading-league": {
    name: "Opinion Trading & League",
    intro: "Playerzpot Media Pvt Ltd",
    description:
      "These modules enable clients to integrate an opinion-based experience into their systems, enhancing engagement and driving revenue through predictions on real-world events like sports and stocks.",
    image: opinionTradingLeagueThumbnail,
    tech: ["node", "express", "postgres-sql", "redis"],
    timeline: "05/2024 - 02/2025",
    related: ["social-network", "memories-webapp"],
  },
  "aarth-realtor": {
    name: "Aarth Realtor",
    intro: "Aarth Realtor Company Website",
    description:
      "A website for Aarth Realtor, a real estate company in Navi Mumbai. Visitors can compare starting prices to buy or rent, filter by type and budget, and estimate a monthly loan payment. Enquiries and job applications open in WhatsApp or email with the message already written.",
    image: aarthRealtorThumbnail,
    tech: ["nextjs", "react", "css"],
    live: "https://aarth-realtor.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/aarth-realtor",
    timeline: "01/2026 - 02/2026",
    related: ["vision-hire-solutions", "mj-interior"],
  },
  "vision-hire-solutions": {
    name: "Vision Hire Solutions",
    intro: "Job Portal Website",
    description:
      "A website for Vision Hire Solutions, a recruitment service for job seekers across India. Visitors can browse trending and recommended jobs with their average salaries, open a page for each job, and get in touch through a contact form.",
    image: visionHireSolutionsThumbnail,
    tech: ["nextjs", "styled-components", "bootstrap", "aos"],
    live: "https://vision-hire-solutions.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/vision-hire-solutions",
    timeline: "01/2025",
    related: ["tjf-motion-pictures", "vikas-enterprises"],
  },
  "tjf-motion-pictures": {
    name: "TJF Motion Pictures",
    intro: "TJF Motion Pictures Company Website",
    description:
      "A website for TJF Motion Pictures, a Mumbai film production company that makes award-winning Hindi short films. It has a page for each film with its video and awards, a photo gallery, press coverage and a contact form, in a frosted-glass design lit by the film on screen.",
    image: tjfMotionPicturesThumbnail,
    tech: ["nextjs", "styled-components", "emailjs", "vercel-analytics"],
    live: "https://tjf-motion-pictures.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/tjf-motion-pictures",
    timeline: "01/2024 - 03/2024",
    related: ["vikas-enterprises", "mj-interior"],
  },
  "mj-interior": {
    name: "MJ Interior",
    intro: "MJ Interior Company Website",
    description:
      "MJ Interior is a company of creative interior designers who have the ability to see the world through an aesthetic filter and transitioning the domain into the versions of their perspective, filled with captivating sights.",
    image: mjInteriorThumbnail,
    tech: ["nextjs", "styled-components", "react-hooks", "aos"],
    live: "https://www.mjinterior.co.in",
    source: "https://github.com/Mukesh-Sharma400/mj-interior",
    timeline: "02/2024 - 03/2024",
    related: ["nps-mutual-fund-module", "opinion-trading-league"],
  },
  "vikas-enterprises": {
    name: "Vikas Enterprises",
    intro: "Vikas Enterprises Company Website",
    description:
      "A website for Vikas Enterprises, an interior design and renovation firm serving Navi Mumbai since 2001. It presents the services, completed projects, a photo gallery and client reviews, with quick ways to call, email or send a message.",
    image: vikasEnterprisesThumbnail,
    tech: ["nextjs", "styled-components", "bootstrap", "aos"],
    live: "https://vikas-enterprises.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/vikas-enterprises",
    timeline: "03/2024 - 04/2024",
    related: ["mj-interior", "aarth-realtor"],
  },
  sociopedia: {
    name: "Sociopedia",
    intro: "Social Media Web Application",
    description:
      "A social network built on the MERN stack. Members can share posts with images, like and comment, send friend requests and message their friends. There are notifications, friend suggestions based on mutual friends, a feed of friends' posts, and a light and dark mode.",
    image: sociopediaThumbnail,
    tech: ["mongo", "express", "react", "node"],
    live: "https://sociopedia-tawny.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Sociopedia",
    timeline: "01/2023",
    related: ["dashboard-webapp", "stack-overflow-clone"],
  },
  "dashboard-webapp": {
    name: "Dashboard Web App",
    intro: "Data Visualization Web Application",
    description:
      "An admin dashboard for an online store, built on the MERN stack and filled with demo data. It charts sales by day, month and category, maps customers by country, and lists products, customers and transactions with search and sorting. Every chart can be read as a table or downloaded as CSV.",
    image: dashboardWebappThumbnail,
    tech: ["mongo", "express", "react", "node"],
    live: "https://dashboard-smoky-three.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Dashboard",
    timeline: "07/2023 - 08/2023",
    related: ["sociopedia", "ecommerce-webapp"],
  },
  "memories-webapp": {
    name: "Memories Web App",
    intro: "Social Blog Web Application",
    description:
      "A place to share photos of where you've been and the stories behind them, built on the MERN stack. Visitors can search memories, browse them by tag and sort by most liked. Members can add, edit, like and comment, and photos are made smaller and cleared of hidden location data before they are uploaded.",
    image: memoriesWebappThumbnail,
    tech: ["mongo", "express", "react", "node"],
    live: "https://memories-wheat.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Memories",
    timeline: "11/2022 - 12/2022",
    related: ["stack-overflow-clone", "youtube-clone"],
  },
  "stack-overflow-clone": {
    name: "Stack Overflow Clone",
    intro: "Copy of Stack Overflow Application",
    description:
      "A question and answer site in the style of Stack Overflow, built on the MERN stack. Visitors can search questions, browse them by tag and sort by votes. Members can ask and answer questions, vote, format code in their posts and edit their profile, with every change checked against its owner on the server.",
    image: stackOverflowCloneThumbnail,
    tech: ["mongo", "express", "react", "node"],
    live: "https://stack-overflow-clone-omega-three.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/StackOverflow-Clone",
    timeline: "12/2022 - 01/2023",
    related: ["youtube-clone", "dashboard-webapp"],
  },
  "social-network": {
    name: "SocialNetwork Web App",
    intro: "Social Media Web Application",
    description:
      "Discover a powerful MERN stack social network app, fueled by MongoDB, ExpressJS, ReactJS, and NodeJS. Experience seamless media management with Cloudinary integration and efficient email communication through SendGrid Email API. Leveraging React Hooks, CORS, Context/RESTful API, and a plethora of other cutting-edge technologies, this app redefines the social networking landscape.",
    image: socialNetworkThumbnail,
    tech: ["mongo", "express", "react", "node"],
    source: "https://github.com/Mukesh-Sharma400/Sociopedia",
    timeline: "07/2022 - 09/2022",
    related: ["memories-webapp", "stack-overflow-clone"],
  },
  "ecommerce-webapp": {
    name: "E-Commerce Web App",
    intro: "Shopping Web Application",
    description:
      "Experience seamless online shopping with our React-based e-commerce app. Powered by ReactJS, Firebase, and Firestore, it utilizes Context API, AJAX, and React Hooks for smooth interactions. With Express, CORS, NodeJS, and RESTful API integration, it ensures secure and efficient data management. Enjoy a user-friendly interface and hassle-free transactions.",
    image: ecommerceWebappThumbnail,
    tech: ["react", "firebase", "axios", "stripe"],
    source: "https://github.com/Mukesh-Sharma400/E-Commerce",
    timeline: "04/2022 - 06/2022",
    related: ["prime-video-clone", "netflix-clone"],
  },
  "youtube-clone": {
    name: "YouTube Clone",
    intro: "Copy of YouTube Application",
    description:
      "The fully responsive YouTube Clone application built with React.js, the YouTube API, Axios, and Bootstrap aims to replicate the core functionality and user experience of YouTube while providing a seamless and intuitive interface for users to discover, watch, and engage with videos.",
    image: youtubeCloneThumbnail,
    tech: ["react", "bootstrap", "youtube-api", "axios"],
    live: "https://you-tube-clone-orcin.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/YouTube-Clone",
    timeline: "07/2023 - 08/2023",
    related: ["dashboard-webapp", "ecommerce-webapp"],
  },
  "movie-finder": {
    name: "Movie Finder",
    intro: "Movie Search Web Application",
    description:
      "Search films and series and see their ratings, plot, cast and awards. Built with React and Vite, it gets its data from the OMDb API through a serverless function that keeps the API key private. Visitors can filter by films or series, share a link to any search, and save favourites in their browser.",
    image: movieFinderThumbnail,
    tech: ["react", "vite", "omdb-api", "serverless"],
    live: "https://movie-finder-amber.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Movie-Finder",
    timeline: "05/2023",
    related: ["youtube-clone", "dashboard-webapp"],
  },
  "power-player": {
    name: "Power Player",
    intro: "Fantasy Cricket Feature Demo",
    description:
      "A working demo of a fantasy cricket feature, built with plain HTML, CSS and JavaScript. Visitors pick up to four players and two overs for each, and their points are multiplied by up to four times. It stops overs from clashing, filters and sorts the players, previews the boosted overs and saves the picks in the browser.",
    image: powerPlayerThumbnail,
    tech: ["html", "css", "javascript"],
    live: "https://power-player.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Power-Player",
    timeline: "03/2024",
    related: ["task-tracker", "movie-finder"],
  },
  "task-tracker": {
    name: "Task Tracker",
    intro: "Daily Task Planner",
    description:
      "A task list built around the day. Today's tasks are sorted by time, with a line that shows the current time between what has passed and what comes next. It also lists late and upcoming tasks, shows the week at a glance, gives reminders while it is open, and saves everything in the browser.",
    image: taskTrackerThumbnail,
    tech: ["angular", "typescript", "vitest"],
    live: "https://task-tracker-five-rouge.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Task-Tracker",
    timeline: "11/2023",
    related: ["age-calculator", "multi-step-form"],
  },
  "multi-step-form": {
    name: "Multi-Step Form",
    intro: "Subscription Sign-Up Form",
    description:
      "A four-step sign-up form for a made-up gaming subscription. An order ticket updates its total as visitors choose a plan, monthly or yearly billing and add-ons. Each step is checked before moving on, and everything can be reviewed and changed before confirming.",
    image: multiStepFormThumbnail,
    tech: ["nextjs", "react", "styled-components"],
    live: "https://multi-step-form-six-zeta.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Multi-Step-Form",
    timeline: "10/2023 - 11/2023",
    related: ["password-generator", "age-calculator"],
  },
  "password-generator": {
    name: "Password Generator",
    intro: "Secure Password Generator",
    description:
      "Makes strong random passwords in the browser, using its secure random generator, without sending or saving them. Visitors choose the length and character types, and can skip characters that look alike. The page changes colour with the strength of the password and estimates how long it would take to guess.",
    image: passwordGeneratorThumbnail,
    tech: ["nextjs", "react", "styled-components"],
    live: "https://password-generator-zeta-rust.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Password-Generator",
    timeline: "10/2023",
    related: ["multi-step-form", "age-calculator"],
  },
  "age-calculator": {
    name: "Age Calculator",
    intro: "Date of Birth Calculator",
    description:
      "Enter a date of birth to see an exact age in years, months and days, worked out on the calendar so leap years and short months are counted correctly. It also shows the progress through the current year of life, the date of the next birthday, the weekday of birth, and the weeks and days lived.",
    image: ageCalculatorThumbnail,
    tech: ["nextjs", "react", "styled-components"],
    live: "https://age-calculator-mauve-phi.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Age-Calculator",
    timeline: "10/2023",
    related: ["movie-finder", "stack-overflow-clone"],
  },
  "prime-video-clone": {
    name: "Prime Video Clone",
    intro: "UI of Prime Video Landing Page",
    description:
      "Discover a captivating streaming experience with our Prime Video clone website. Crafted with HTML, CSS, and Javascript, it offers a vast library of movies and TV shows for your enjoyment. Immerse yourself in high-quality content, user-friendly navigation, and personalized recommendations, all within a sleek and intuitive interface. Start binge-watching today!",
    image: primeVideoCloneThumbnail,
    tech: ["html", "css", "javascript"],
    live: "https://prime-video-clone-lime.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Prime-Video-Clone",
    timeline: "11/2021 - 12/2021",
    related: ["netflix-clone", "mj-interior"],
  },
  "netflix-clone": {
    name: "Netflix Clone",
    intro: "UI of Netflix Landing Page",
    description:
      "Introducing our Netflix clone website! Built using HTML, CSS, and Javascript, this platform offers a seamless streaming experience. Enjoy a vast library of movies and TV shows, personalized recommendations, and user-friendly interface. Dive into the world of entertainment and binge-watch your favorite content at your convenience.",
    image: netflixCloneThumbnail,
    tech: ["html", "css", "javascript"],
    live: "https://netflix-clone-mocha-seven-97.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Netflix-Clone",
    timeline: "10/2021 - 11/2021",
    related: ["mj-interior", "nps-mutual-fund-module"],
  },
};

export const featuredProjectSlugs = [
  "nps-mutual-fund-module",
  "opinion-trading-league",
  "social-network",
  "memories-webapp",
];

// Shape expected by <ProjectCard />
export const toProjectCard = (slug) => ({
  name: projects[slug].name,
  image: projects[slug].image,
  href: `/projects/${slug}`,
  description: projects[slug].intro,
});

export const projectCards = Object.keys(projects).map(toProjectCard);
export const featuredProjectCards = featuredProjectSlugs.map(toProjectCard);
