// Same data as portfolio.json, loaded by index.html. Keep the two files in step.
window.PORTFOLIO_DATA = {
  "config": {
    "defaultTheme": "dark",
    "formEndpoint": "https://formspree.io/f/maejabbn"
  },
  "seo": {
    "title": "Yasin Siraj Shamrat | Senior Software Engineer",
    "description": "Yasin Siraj Shamrat is a senior software engineer in Chattogram, Bangladesh. He builds business apps with Flutter, Vue.js, Django and Laravel, and runs their releases on AWS.",
    "keywords": [
      "Yasin Siraj Shamrat",
      "Senior Software Engineer",
      "Flutter Developer",
      "Dart",
      "Laravel",
      "PHP Developer",
      "AWS",
      "DevOps",
      "Docker",
      "Terraform",
      "Chattogram",
      "Bangladesh"
    ],
    "ogImage": "Shamrat.jpg"
  },
  "profile": {
    "name": "Yasin Siraj Shamrat",
    "title": "Senior Software Engineer",
    "subtitle": "Mobile apps in Flutter, web and backend in Vue.js, Django and Laravel, and the AWS releases behind them.",
    "avatar": "Shamrat.jpg",
    "location": "Chattogram, Bangladesh",
    "email": "yshamrat@gmail.com",
    "phone": "+880 1830 660 991",
    "careerStartDate": "2019-05-01",
    "resumeUrl": "resume_yasin_shamrat.pdf",
    "socials": [
      {
        "platform": "GitHub",
        "url": "https://github.com/shamrat1",
        "icon": "github"
      },
      {
        "platform": "StackOverflow",
        "url": "https://stackoverflow.com/users/9300164/yasin-shamrat",
        "icon": "stack-overflow"
      },
      {
        "platform": "LinkedIn",
        "url": "https://www.linkedin.com/in/yasin-shamrat/",
        "icon": "linkedin"
      },
      {
        "platform": "HackerRank",
        "url": "https://www.hackerrank.com/yshamrat",
        "icon": "hackerrank"
      },
      {
        "platform": "Instagram",
        "url": "https://www.instagram.com/yasinshamrat/",
        "icon": "instagram"
      }
    ],
    "headline": "I build business apps and ship them to production",
    "heroImage": {
      "src": "",
      "alt": "",
      "caption": ""
    },
    "releasePath": {
      "caption": "How a release runs in my DevOps work",
      "steps": [
        {
          "name": "Code",
          "detail": "Coding standards and a set branching strategy"
        },
        {
          "name": "Build",
          "detail": "Docker image pushed to Amazon ECR"
        },
        {
          "name": "Promote",
          "detail": "Azure DevOps release, preproduction to production"
        },
        {
          "name": "Run",
          "detail": "ECS on Terraform-managed AWS, watched in Datadog"
        }
      ]
    }
  },
  "about": {
    "bio": "I'm a software engineer in Chattogram, working remotely with teams abroad. Most of my work is business software: a workshop management app, e-commerce, delivery and ticket booking.\n\nI work across the whole product. I build the mobile app, the web frontend and the backend, connect hardware such as USB and Bluetooth receipt printers, and set up the cloud infrastructure and releases that keep it running.",
    "skills": [
      {
        "category": "Mobile",
        "items": [
          "Flutter",
          "Dart",
          "Swift",
          "iOS & Android SDKs",
          "REST APIs",
          "Riverpod",
          "GetX",
          "Provider"
        ]
      },
      {
        "category": "Backend and web",
        "items": [
          "PHP (Laravel)",
          "Python (Django)",
          "Vue.js",
          "MySQL",
          "MongoDB",
          "Apache & Nginx",
          "WebSockets",
          "Supervisor"
        ]
      },
      {
        "category": "DevOps and cloud",
        "items": [
          "AWS (ECS, ECR, Lambda, S3, IAM)",
          "Azure DevOps",
          "GitHub Actions",
          "Terraform",
          "Ansible",
          "Docker",
          "Datadog",
          "PowerShell"
        ]
      },
      {
        "category": "Languages and tools",
        "items": [
          "C/C++",
          "Python",
          "Bash",
          "JavaScript (ES6, jQuery)",
          "Git",
          "Postman"
        ]
      },
      {
        "category": "Creative",
        "items": [
          "Video Production"
        ]
      }
    ],
    "languages": [
      {
        "name": "Bengali",
        "level": "Native"
      },
      {
        "name": "English",
        "level": "Fluent"
      }
    ]
  },
  "experience": [
    {
      "role": "Senior Software Engineer",
      "company": "Ichiban Auto Limited",
      "companyUrl": "https://www.workshoplogic.com/",
      "location": "New Zealand",
      "startDate": "2024-12",
      "endDate": "Present",
      "type": "Full-time, Remote",
      "highlights": [
        "Developed the Workshop Logic mobile application from the ground up using Flutter.",
        "Implemented features across the Vue.js web frontend and Django backend, and brought the web app's mechanic screen features to mobile.",
        "Helping migrate storage from AWS S3 to Cloudflare R2, saving around $2,000 USD per month.",
        "Helped dockerize the application.",
        "Designed and implemented complex UI components and state management architectures.",
        "Integrated REST APIs and real-time features to support customers, technicians, and administrators.",
        "Optimized app performance for efficient memory and resource usage across devices.",
        "Continuously resolved production issues, enhanced code quality, and improved app stability through analytics."
      ],
      "technologies": [
        "Flutter",
        "Dart",
        "Vue.js",
        "Django",
        "Docker",
        "Cloudflare R2",
        "AWS S3",
        "REST APIs",
        "State Management",
        "Firebase",
        "Clean Architecture"
      ]
    },
    {
      "role": "DevOps Engineer",
      "company": "Confidential Client",
      "companyUrl": "",
      "location": "United States",
      "startDate": "2025-11",
      "endDate": "2026-10",
      "type": "Part-time, Remote",
      "highlights": [
        "Built a Terraform project from scratch to provision and maintain AWS infrastructure across preproduction and production.",
        "Set the coding standards, branching strategy, release promotion process, and security checks.",
        "Developed ECS and Lambda deployment scripts for Azure DevOps release pipelines, and streamlined Docker image builds to Amazon ECR.",
        "Created a reusable Datadog integration template for application tracing, logs, and custom metrics.",
        "Helped add live-user, connected-node, and open-tab telemetry to an ERP system.",
        "Found the root cause of recurring scheduled-task deployment failures and built a PowerShell deployment guard to prevent them.",
        "Resolved 20+ build and release pipeline incidents across teams."
      ],
      "technologies": [
        "AWS",
        "Terraform",
        "Amazon ECS",
        "Docker",
        "Azure DevOps",
        "Datadog",
        "PowerShell"
      ]
    },
    {
      "role": "Software Engineer",
      "company": "Marsa Technologies",
      "companyUrl": "http://marsatechnologies.com",
      "location": "Chattogram, Bangladesh",
      "startDate": "2021-06",
      "endDate": "2024-11",
      "type": "Full-time",
      "highlights": [
        "Responsible for defining, architecting, and developing software for sister concern companies and global SaaS products.",
        "Engineered POS printing systems in JavaScript and Flutter to communicate natively with USB/BLE ESC/POS hardware.",
        "Built and maintained low-latency WebSocket backend services, running with Supervisor on VPS (RHEL).",
        "Designed custom UIs in Flutter and integrated core Firebase services (Push Notifications, Crashlytics, Remote Config)."
      ],
      "technologies": [
        "Flutter",
        "Dart",
        "Laravel",
        "WebSockets",
        "Supervisor",
        "RHEL",
        "USB/BLE ESC/POS",
        "Firebase"
      ]
    },
    {
      "role": "Software Engineer",
      "company": "Anazbd",
      "companyUrl": "http://anazbd.com",
      "location": "Chattogram, Bangladesh",
      "startDate": "2020-02",
      "endDate": "2021-05",
      "type": "Full-time, Remote",
      "highlights": [
        "Developed E-commerce platform for Web and mobile applications.",
        "Distributed and assigned development tasks among the associates.",
        "Ensured smooth running of production servers and core applications.",
        "Responsible for defining and developing software for diverse business tasks.",
        "Collaborated in a team environment to share best practices.",
        "Ensured software quality, compliance, and cloud security."
      ],
      "technologies": [
        "Flutter",
        "Dart",
        "PHP",
        "Laravel",
        "MySQL",
        "Ubuntu VPS",
        "E-Commerce Architecture"
      ]
    },
    {
      "role": "Software Engineer",
      "company": "Spinner Tech Limited",
      "companyUrl": "https://www.spinnertech.dev/",
      "location": "Chattogram, Bangladesh",
      "startDate": "2019-10",
      "endDate": "2021-01",
      "type": "Full-time, Remote",
      "highlights": [
        "Assigned features and coordinated tasks among team members.",
        "Ensured application security and conducted code reviews before deployments.",
        "Planned entire development cycles and collected specifications for developing software.",
        "Developed various Web Applications and Services as per global customer requirements.",
        "Performed black box and white box testing to maintain high software standards."
      ],
      "technologies": [
        "PHP",
        "Laravel",
        "JavaScript",
        "MySQL",
        "HTML5/CSS3",
        "REST APIs",
        "Git"
      ]
    }
  ],
  "projects": [
    {
      "id": "workshop-logic",
      "title": "Workshop Logic",
      "shortDescription": "Workshop management app for customers, technicians and administrators.",
      "longDescription": "The mobile app for the Workshop Logic CRM, built from the ground up in Flutter at Ichiban Auto. It connects to the platform over REST APIs with real-time features, and brings the web app's mechanic screen to mobile. I also work on the Vue.js web frontend and Django backend.",
      "technologies": [
        "Flutter",
        "Dart",
        "Vue.js",
        "Django",
        "REST APIs",
        "Firebase"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.workshoplogic",
      "category": "Mobile",
      "featured": true
    },
    {
      "id": "marsa-transport",
      "title": "Marsa Transport",
      "shortDescription": "Agent booking app integrated with custom ESC/POS printers.",
      "longDescription": "A specialized tool developed for Marsa Transport agents. Integrates webview bridges, custom JavaScript channels, and a tailored ESC/POS print library written from scratch to parse and send print commands to USB and BLE wireless ticket printers.",
      "technologies": [
        "Flutter",
        "WebView",
        "JavaScript Channels",
        "ESC/POS",
        "BLE Printing"
      ],
      "githubUrl": "",
      "liveUrl": "",
      "category": "Mobile",
      "featured": true
    },
    {
      "id": "abdaar",
      "title": "Abdaar Life Style",
      "shortDescription": "Hyperlocal delivery platform for food, groceries, and parcels.",
      "longDescription": "Abdaar is a customer services application for hyperlocal food delivery, parcel forwarding, medicine delivery, and grocery shopping. Integrates geolocation auto-completion, reverse geocoding, real-time tracking via Google Maps, WebSocket coordination, and directions routing.",
      "technologies": [
        "Flutter",
        "REST API",
        "Riverpod",
        "Geolocation",
        "Google Maps",
        "WebSockets"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.abdaar",
      "category": "Mobile",
      "featured": true
    },
    {
      "id": "likkutei-sichos",
      "title": "Likkutei Sichos",
      "shortDescription": "Religious blog and audio/video streaming provider.",
      "longDescription": "A unified platform for collective lectures, blog entries, and streaming of religious discussion videos and audio podcasts. Built for both iOS and Android, leveraging low-level downloads in background isolates, picture-in-picture stream rendering, and advanced audio services.",
      "technologies": [
        "Flutter",
        "GetX",
        "Rest API",
        "Provider",
        "Audio & Video Services",
        "Isolates"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=org.likkuteisichos",
      "category": "Mobile",
      "featured": true
    },
    {
      "id": "tictactoe",
      "title": "MultiPlayer TicTacToe",
      "shortDescription": "Low-latency multiplayer game using real-time synchronization.",
      "longDescription": "A test project designed to learn and implement low-latency multiplayer gaming systems. Built on Flutter, it leverages Firestore real-time listeners to sync game states instantly between two players across different networks with minimal latency.",
      "technologies": [
        "Flutter",
        "Firebase",
        "Firestore",
        "Dart"
      ],
      "githubUrl": "https://github.com/shamrat1/flutter_multiplayer_tictactoe",
      "liveUrl": "",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "audio-player",
      "title": "Offline Audio Player",
      "shortDescription": "Privacy-focused, completely ad-free offline music player.",
      "longDescription": "An ad-free, offline music player that prioritizes user privacy. Offers seamless background audio playback, allowing you to enjoy your library while using other applications. Features playlist support to easily organize collections and remembers playback progress automatically.",
      "technologies": [
        "Flutter",
        "Dart",
        "JustAudio",
        "JustAudio Background"
      ],
      "githubUrl": "https://github.com/shamrat1/flutter-audio-player",
      "liveUrl": "",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "zodiac-talks",
      "title": "Zodiac Talks",
      "shortDescription": "Comprehensive horoscope tracking and compatibility analyzer.",
      "longDescription": "ZodiacTalks is a dynamic horoscope application providing details about astrology signs, compatibility, and lucky numbers. Developed with high-quality widgets and structured state management, it implements in-app subscriptions and localized notifications to drive retention.",
      "technologies": [
        "Flutter",
        "Riverpod",
        "Notifications",
        "Admob",
        "In-App Subscriptions",
        "Dart"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.zodiac.talks.daily_horoscope",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "tikpro",
      "title": "TikPro",
      "shortDescription": "HD video and audio downloader with seamless subscriptions.",
      "longDescription": "TikPro is a specialized utility app designed to download HD audio and video from TikTok links. Integrated with Google AdMob to serve Native, Banner, and Interstitial ads, and equipped with Google and Apple In-App Subscriptions for premium ad-free experiences.",
      "technologies": [
        "Flutter",
        "Riverpod",
        "Rest API",
        "Audio & Video Services",
        "Admob",
        "Subscriptions"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.tik_pro",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "cliqpack",
      "title": "CliqPack E-Commerce",
      "shortDescription": "Multivendor e-commerce app with virtual try-on features.",
      "longDescription": "CliqPack is a complex multivendor e-commerce application. Key capabilities include a collaborative Group Buy module, dynamic shopping carts, order checkouts, and an experimental Virtual Try-On AR feature to overlay accessories in real-time.",
      "technologies": [
        "Flutter",
        "REST API",
        "GetX",
        "Firebase",
        "Augmented Reality"
      ],
      "githubUrl": "",
      "liveUrl": "https://apps.apple.com/ng/app/cliqpack/id1595803206",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "expense-manager",
      "title": "Expense Manager",
      "shortDescription": "Cross-platform personal finance and goal tracker.",
      "longDescription": "A robust personal finance manager that operates across Mobile, Web, and Windows platforms. Enables users to categorize monthly income, track live expenditures, formulate saving goals, create task checklists, and visualize financial trends.",
      "technologies": [
        "Flutter",
        "GetX",
        "REST API",
        "Flare Animations",
        "Local Notifications",
        "AdMob"
      ],
      "githubUrl": "https://github.com/shamrat1/expense_manager",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.mr_flutter.expense_manager&hl=en&gl=US",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "rarare",
      "title": "Rarare Civic Tracker",
      "shortDescription": "Civic issue tracking, community collaboration, and voting platform.",
      "longDescription": "Rarare is a civic collaboration application that allows citizens to report public issues, coordinate community-driven solutions, sign petitions, and vote on local initiatives. Uses OAuth authentication and real-time mapping nodes.",
      "technologies": [
        "Flutter",
        "REST API",
        "Provider",
        "Firebase",
        "OAuth",
        "Google Maps"
      ],
      "githubUrl": "",
      "liveUrl": "",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "anazbd-app",
      "title": "Anazbd Mobile App",
      "shortDescription": "Groceries and lifestyle online delivery application.",
      "longDescription": "Mobile application for the Anazbd e-commerce ecosystem. Implements catalog browsing, flash sales timers, complex payment integrations, order tracking, and localized push messaging.",
      "technologies": [
        "Flutter",
        "REST API",
        "Provider",
        "Firebase",
        "OAuth"
      ],
      "githubUrl": "",
      "liveUrl": "https://play.google.com/store/apps/details?id=com.anazbd.anaz_bd&hl=en_US&gl=US",
      "category": "Mobile",
      "featured": false
    },
    {
      "id": "anazbd-backend",
      "title": "Anazbd Backend Core",
      "shortDescription": "E-commerce web portal and API hub built with Laravel.",
      "longDescription": "The high-throughput backend architecture powering Anazbd. Built using Laravel and PHP, it hosts administration control panels, provides RESTful services to iOS/Android apps, synchronizes inventory, and manages order dispatch queues via Livewire and jQuery.",
      "technologies": [
        "PHP",
        "Laravel",
        "LiveWire",
        "JQuery",
        "MySQL",
        "REST APIs"
      ],
      "githubUrl": "",
      "liveUrl": "",
      "category": "Web",
      "featured": false
    }
  ],
  "education": [
    {
      "institution": "International Islamic University Chittagong (IIUC)",
      "degree": "B.Sc. in Computer Science & Engineering",
      "duration": "2013 - 2018",
      "details": "Major in Software Engineering. Solved 500+ algorithmic problems across UVA, Codeforces, and HackerRank. Ranked 2nd in IIUC IUPC 2017 and 5th in EDU Programming Contest 2018."
    },
    {
      "institution": "JMCC College, Chittagong",
      "degree": "Higher Secondary Certificate",
      "duration": "2011 - 2013",
      "details": "Major in Science. Graduated with a focus on Mathematics and Physics."
    },
    {
      "institution": "Meher Afzal School, Chittagong",
      "degree": "Secondary School Certificate",
      "duration": "2005 - 2010",
      "details": "Major in Science. Completed foundational secondary education with academic distinction."
    }
  ]
};
