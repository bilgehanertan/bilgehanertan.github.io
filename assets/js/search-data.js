// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "Papers and preprints, newest first.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Teaching experience and course materials.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Open-source projects I build and/or contribute to across different organizations.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "Curriculum Vitae",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "teachings-workshop-instructor-ai-agents-in-practice-cwi-amsterdam",
          title: 'Workshop Instructor - AI Agents in Practice @ CWI Amsterdam',
          description: "Workshop series on using AI agents in research and technical work, for 50+ researchers, students and professors at CWI",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/ai-agents-cwi.html";
            },},{id: "teachings-workshop-instructor-ai-agents-in-practice-nwo-i-edition",
          title: 'Workshop Instructor - AI Agents in Practice, NWO-I Edition',
          description: "One-day workshop on AI agents for 70+ researchers and students across the NWO-I institutes (the ten national research institutes of the Dutch Research Council)",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/ai-agents-nwoi.html";
            },},{id: "teachings-guest-lecture-data-protection-technologies-course-university-of-amsterdam",
          title: 'Guest Lecture - Data Protection Technologies Course @ University of Amsterdam',
          description: "Master&#39;s-level course at University of Amsterdam",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-protection-uva.html";
            },},{id: "teachings-teaching-assistant-secure-programming",
          title: 'Teaching Assistant - Secure Programming',
          description: "Undergraduate course at VU Amsterdam",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/secure-programming-vu.html";
            },},{id: "teachings-cybersecurity-workshops-sucyber",
          title: 'Cybersecurity Workshops - SUCyber',
          description: "Hands-on cybersecurity workshops at Sabanci University",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/sucyber-workshops.html";
            },},{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/cv.pdf", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%62%69%6C%67%65%68%61%6E@%63%77%69.%6E%6C", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/bilgehanertan", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/mbilgehanertan", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://x.com/mbilgehanertan", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0009-0005-2651-7301", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=ttpkyXEAAAAJ", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
