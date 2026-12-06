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
        },{
      id: "paper-ertan2026fundamental",
      title: "ACM CCS 2026 · Fundamental Limitations of Favorable Privacy-Utility Guarantees for DP-SGD",
      description: "In Proceedings of the 2026 ACM SIGSAC Conference on Computer and Communications Security (CCS ’26), 2026 Ertan van Dijk",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2026fundamental/";
      },
    },{
      id: "paper-ertan2026paczero",
      title: "NeurIPS’26 · PACZero: PAC-Private Fine-Tuning of Language Models via Sign Quantization",
      description: "In Advances in Neural Information Processing Systems (NeurIPS 2026), 2026 Ertan Zhu Nguyen van Dijk Devadas",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2026paczero/";
      },
    },{
      id: "paper-ertan2026cai",
      title: "Preprint · 2026 · Certified Agentic Integrity: Bounding How Far Misbehaving Agents Can Steer an LLM Team",
      description: "alphaXiv preprint, 2026 Ertan Zhu van Dijk Devadas",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2026cai/";
      },
    },{
      id: "paper-mahmood2026beyond",
      title: "IEEE S&P Magazine · 2026 · Beyond Stop Signs: Why Evasion Attacks Matter Even More",
      description: "IEEE Security & Privacy, 2026 Mahmood Ertan van Dijk",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/mahmood2026beyond/";
      },
    },{
      id: "paper-ertan2026closedform",
      title: "Preprint · 2026 · Closed-Form Noise Calibration Against Membership Inference for Random-Allocation DP-SGD",
      description: "CoRR, 2026 Ertan van Dijk",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2026closedform/";
      },
    },{
      id: "paper-vandijk2026tradeoff",
      title: "Preprint · 2026 · Trade-off Functions for DP-SGD with Subsampling based on Random Allocation: Tight Upper and Lower Bounds",
      description: "CoRR, 2026 van Dijk Ertan",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/vandijk2026tradeoff/";
      },
    },{
      id: "paper-ertan2026evidentiary",
      title: "Preprint · 2026 · On the Evidentiary Limits of Membership Inference for Copyright Auditing",
      description: "CoRR, 2026 Ertan Böge Chen Mahmood van Dijk",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2026evidentiary/";
      },
    },{
      id: "paper-damie2026tosss",
      title: "ACM IWSPA · 2026 · TOSSS: a CVE-based Software Security Benchmark for Large Language Models",
      description: "In Proceedings of the 12th ACM International Workshop on Security and Privacy Analytics (IWSPA ’26), 2026 Damie Ertan Essoussi Makhanu Peter Wensveen",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/damie2026tosss/";
      },
    },{
      id: "paper-ertan2025beyond",
      title: "Preprint · 2025 · Beyond Anonymization: Object Scrubbing for Privacy-Preserving 2D and 3D Vision Tasks",
      description: "CoRR, 2025 Ertan Sahu Nguyen Mahmood van Dijk",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/ertan2025beyond/";
      },
    },{
      id: "paper-boge2025biologically",
      title: "xAI 2025 · A Biologically Inspired Filter Significance Assessment Method for Model Explanation",
      description: "In Explainable Artificial Intelligence, 2025 Böge Gunindi Ertan Aptoula Alp Ozkan",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/boge2025biologically/";
      },
    },{
      id: "paper-boge2024unveiling",
      title: "ACM DTRAP · 2025 · Unveiling Cyber Threat Actors: A Hybrid Deep Learning Approach for Behavior-based Attribution",
      description: "Digital Threats: Research and Practice, 2025 Böge Ertan Alptekin Çetin",
      section: "Publications",
      handler: () => {
        window.location.href = "/publications/boge2024unveiling/";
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
