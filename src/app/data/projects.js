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
    related: ["opinion-trading-league", "aarth-realtor"],
  },
  "opinion-trading-league": {
    name: "Opinion Trading & League",
    intro: "Playerzpot Media Pvt Ltd",
    description:
      "These modules enable clients to integrate an opinion-based experience into their systems, enhancing engagement and driving revenue through predictions on real-world events like sports and stocks.",
    image: opinionTradingLeagueThumbnail,
    tech: ["node", "express", "postgres-sql", "redis"],
    timeline: "05/2024 - 02/2025",
    related: ["aarth-realtor", "vision-hire-solutions"],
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
    related: ["vision-hire-solutions", "tjf-motion-pictures"],
  },
  "vision-hire-solutions": {
    name: "Vision Hire Solutions",
    intro: "Job Portal Website",
    description:
      "A job portal for India with three kinds of account. Job seekers keep a profile and resume, save jobs and follow their applications. Companies post jobs and review applicants. An admin approves companies and jobs before they appear. Built with Next.js, with an Express and MongoDB API behind it.",
    image: visionHireSolutionsThumbnail,
    tech: ["nextjs", "styled-components", "node", "express", "mongo"],
    live: "https://vision-hire-solutions.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/vision-hire-solutions",
    timeline: "01/2025",
    related: ["tjf-motion-pictures", "mj-interior"],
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
    related: ["mj-interior", "vikas-enterprises"],
  },
  "mj-interior": {
    name: "MJ Interior",
    intro: "MJ Interior Company Website",
    description:
      "A website for MJ Interior, an interior design and renovation company in Navi Mumbai, established in 2007. It presents the services, completed projects, a photo gallery and client reviews, and visitors can ask for a quote through a contact form.",
    image: mjInteriorThumbnail,
    tech: ["nextjs", "styled-components", "emailjs", "aos"],
    live: "https://www.mjinterior.co.in",
    source: "https://github.com/Mukesh-Sharma400/mj-interior",
    timeline: "02/2024 - 03/2024",
    related: ["vikas-enterprises", "sociopedia"],
  },
  "vikas-enterprises": {
    name: "Vikas Enterprises",
    intro: "Vikas Enterprises Company Website",
    description:
      "A website for Vikas Enterprises, an interior design and renovation firm serving Navi Mumbai since 2001. It presents the services, completed projects, a photo gallery and client reviews, with quick ways to call, email or send a message.",
    image: vikasEnterprisesThumbnail,
    tech: ["nextjs", "styled-components", "emailjs", "aos"],
    live: "https://vikas-enterprises.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/vikas-enterprises",
    timeline: "03/2024 - 04/2024",
    related: ["sociopedia", "dashboard-webapp"],
  },
  sociopedia: {
    name: "Sociopedia",
    intro: "Social Media Web Application",
    description:
      "A social network built on the MERN stack. Members can share posts with images, like and comment, send friend requests and message their friends. There are notifications, friend suggestions based on mutual friends, a feed of friends' posts, and a light and dark mode.",
    image: sociopediaThumbnail,
    tech: ["mongo", "express", "react", "node", "redux", "material-ui"],
    live: "https://sociopedia-tawny.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Sociopedia",
    timeline: "01/2023",
    related: ["dashboard-webapp", "memories-webapp"],
  },
  "dashboard-webapp": {
    name: "Dashboard Web App",
    intro: "Data Visualization Web Application",
    description:
      "An admin dashboard for an online store, built on the MERN stack and filled with demo data. It charts sales by day, month and category, maps customers by country, and lists products, customers and transactions with search and sorting. Every chart can be read as a table or downloaded as CSV.",
    image: dashboardWebappThumbnail,
    tech: ["mongo", "express", "react", "node", "redux", "material-ui", "nivo"],
    live: "https://dashboard-smoky-three.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Dashboard",
    timeline: "07/2023 - 08/2023",
    related: ["memories-webapp", "stack-overflow-clone"],
  },
  "memories-webapp": {
    name: "Memories Web App",
    intro: "Social Blog Web Application",
    description:
      "A place to share photos of where you've been and the stories behind them, built on the MERN stack. Visitors can search memories, browse them by tag and sort by most liked. Members sign in with Google or a password to add, edit, like and comment, and photos are cleared of hidden location data before they are uploaded.",
    image: memoriesWebappThumbnail,
    tech: ["mongo", "express", "react", "node", "vite", "react-query"],
    live: "https://memories-wheat.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Memories",
    timeline: "11/2022 - 12/2022",
    related: ["stack-overflow-clone", "social-network"],
  },
  "stack-overflow-clone": {
    name: "Stack Overflow Clone",
    intro: "Copy of Stack Overflow Application",
    description:
      "A question and answer site in the style of Stack Overflow, built on the MERN stack. Visitors can search questions, browse them by tag and sort by votes. Members can ask and answer questions, vote, format code in their posts and edit their profile, with every change checked against its owner on the server.",
    image: stackOverflowCloneThumbnail,
    tech: ["mongo", "express", "react", "node", "vite", "redux"],
    live: "https://stack-overflow-clone-omega-three.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/StackOverflow-Clone",
    timeline: "12/2022 - 01/2023",
    related: ["social-network", "ecommerce-webapp"],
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
    related: ["ecommerce-webapp", "youtube-clone"],
  },
  "ecommerce-webapp": {
    name: "E-Commerce Web App",
    intro: "Shopping Web Application",
    description:
      "A demo shop for made-up phones, earphones and watches, built with React and Vite. Visitors can search, filter and sort, fill a basket that survives a refresh, check out and see past orders. Firebase handles the accounts, and a serverless function works out the prices and takes test card payments through Stripe.",
    image: ecommerceWebappThumbnail,
    tech: ["react", "vite", "firebase", "stripe", "serverless"],
    live: "https://e-commerce-16tj.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/E-Commerce",
    timeline: "04/2022 - 06/2022",
    related: ["youtube-clone", "movie-finder"],
  },
  "youtube-clone": {
    name: "YouTube Clone",
    intro: "Copy of YouTube Application",
    description:
      "A video site in the style of YouTube, built with React and the YouTube Data API. Visitors can browse popular videos and categories, search for videos and channels, and watch with the description and more from the same channel alongside. It has light and dark themes, and the API key stays on the server.",
    image: youtubeCloneThumbnail,
    tech: ["react", "vite", "youtube-api", "serverless"],
    live: "https://you-tube-clone-orcin.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/YouTube-Clone",
    timeline: "07/2023 - 08/2023",
    related: ["movie-finder", "power-player"],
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
    related: ["power-player", "task-tracker"],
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
    related: ["task-tracker", "multi-step-form"],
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
    related: ["multi-step-form", "password-generator"],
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
    related: ["age-calculator", "prime-video-clone"],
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
    related: ["prime-video-clone", "netflix-clone"],
  },
  "prime-video-clone": {
    name: "Prime Video Clone",
    intro: "Copy of Prime Video Design",
    description:
      "An unofficial copy of the Prime Video design, built with plain HTML, CSS and JavaScript. Visitors can browse 165 films and series in rows, search by title, genre or year, filter by movies or TV shows, see details for each title and keep a watchlist in their browser.",
    image: primeVideoCloneThumbnail,
    tech: ["html", "css", "javascript"],
    live: "https://prime-video-clone-lime.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Prime-Video-Clone",
    timeline: "11/2021 - 12/2021",
    related: ["netflix-clone", "nps-mutual-fund-module"],
  },
  "netflix-clone": {
    name: "Netflix Clone",
    intro: "Copy of Netflix Design",
    description:
      "An unofficial copy of the Netflix design, built with plain HTML, CSS and JavaScript. Visitors can browse 160 films and series in rows, search by title, genre or year, see details for each title, watch a trailer and keep their own list in the browser.",
    image: netflixCloneThumbnail,
    tech: ["html", "css", "javascript"],
    live: "https://netflix-clone-mocha-seven-97.vercel.app",
    source: "https://github.com/Mukesh-Sharma400/Netflix-Clone",
    timeline: "10/2021 - 11/2021",
    related: ["nps-mutual-fund-module", "opinion-trading-league"],
  },
};

export const featuredProjectSlugs = [
  "nps-mutual-fund-module",
  "opinion-trading-league",
  "sociopedia",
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
