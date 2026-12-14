/**
 * PHOENIX '27 - Sethu Institute of Technology
 * Department of Artificial Intelligence & Data Science
 * Official Symposium Interactive Script
 */

// Global Google Form Redirect URL provided by the user
const REGISTRATION_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSd8z9_qtpH0shXrpxAfqFMg9-ZPQvwAmRl6vtFiF-tU2SIt1w/viewform?usp=publish-editor";

// Event Data Store with full official rulebook & rounds details
const EVENTS_DATA = {
  "paper-presentation": {
    id: "paper-presentation",
    title: "Paper Presentation",
    tagline: "Unleash Research • Inspire Innovation",
    category: "Flagship",
    badgeClass: "tag-badge-gold",
    teamSize: "1 – 2 Members",
    facultyCoordinator: "Mrs. T. Vijayashanthi & Mrs. G. Girahalakshmi",
    coordinator: "M. Munerra Begam",
    registrationFee: "₹300 per participant",
    timing: "Morning Session • 10:30 AM",
    description: "A premier platform for aspiring engineers and researchers to present cutting-edge technological advancements and original research in Artificial Intelligence, Data Science, and allied domains.",
    domains: [
      "Artificial Intelligence (AI)",
      "Machine Learning (ML)",
      "Deep Learning (DL)",
      "Data Science",
      "Big Data Analytics",
      "Natural Language Processing (NLP)",
      "Computer Vision",
      "Generative AI",
      "Internet of Things (IoT)",
      "Cloud Computing",
      "Cybersecurity",
      "Blockchain Technology",
      "Robotics and Automation",
      "Data Mining",
      "Neural Networks",
      "Explainable AI (XAI)",
      "Edge Computing",
      "Human-Computer Interaction",
      "Software Engineering",
      "Emerging Technologies",
      "Networks",
      "Others"
    ],
    rules: [
      "Maximum of 2 members per team (1 – 2 members).",
      "The paper must be original and free from plagiarism.",
      "Participants must submit their PPT slides/paper abstract prior to presentation.",
      "Each team will be given 7 minutes for presentation followed by 3 minutes of Q&A with judges.",
      "Bring 2 hard copies of the abstract along with digital presentation on a pen drive.",
      "Decision of the evaluation panel is final and binding."
    ],
    judgingCriteria: [
      "Originality & Innovation of the Idea (25 Marks)",
      "Technical Depth & Methodology (25 Marks)",
      "Clarity of Presentation & Slides Design (25 Marks)",
      "Response to Judge Questions & Q&A Handling (25 Marks)"
    ],
    contact: "Faculty & Student Coordinators: Dept. of AI&DS"
  },

  "tech-titans": {
    id: "tech-titans",
    title: "TECH TITANS",
    tagline: "Knowledge Meets Logic",
    category: "Technical",
    badgeClass: "tag-badge",
    teamSize: "2 Members",
    facultyCoordinator: "Mrs. S. Pooncholai",
    coordinator: "S. Mohammed Rifana Barvin",
    registrationFee: "₹300 per participant",
    timing: "Round 1: 10:45 AM | Finals: 01:45 PM",
    description: "Tech Titans is a three-round technical quiz competition designed to evaluate participants' technical knowledge, logical reasoning, programming skills, and problem-solving abilities. The event challenges participants through a written quiz, a rapid-fire round, and an output prediction challenge, ensuring an exciting and competitive experience for all.",
    rounds: [
      {
        name: "Round 1 – Tech Sprint",
        desc: "A written screening test consisting of multiple-choice questions covering various technical domains to evaluate fundamental knowledge and analytical acumen.",
        topics: [
          "Artificial Intelligence & Machine Learning",
          "Data Science & Statistical Basics",
          "Programming Fundamentals (Python / C / Java)",
          "Computer Networks & Protocols",
          "Cyber Security Essentials",
          "Database Management Systems (DBMS / SQL)",
          "Current Technology Trends & Industry Innovations",
          "Logical Reasoning & Aptitude"
        ],
        rules: [
          "25 Multiple Choice Questions (MCQs).",
          "Duration: 20 Minutes.",
          "Each question carries equal marks. No negative marking.",
          "Strictly no mobile phones or electronic gadgets allowed.",
          "Top 10 Teams will qualify for Round 2."
        ]
      },
      {
        name: "Round 2 – Rapid Fire",
        desc: "Tests the participants' speed, confidence, and technical awareness under ticking clock pressure.",
        rules: [
          "Each team gets exactly 60 seconds.",
          "A maximum of 10 questions will be fired.",
          "Topics span AI, programming, networking, and current tech.",
          "Teams may pass questions; skipped questions won't be repeated.",
          "Top 5 Teams will qualify for Round 3."
        ]
      },
      {
        name: "Round 3 – Output Challenge",
        desc: "Evaluates programming logic by asking teams to predict the exact output of complex code snippets without compilers.",
        rules: [
          "Code snippets displayed on the projector screen.",
          "30–45 seconds allotted to analyze each program.",
          "Questions cover loops, conditionals, pointers, arrays, strings, and recursion.",
          "No compiler, IDE, calculator, or phone allowed.",
          "The team with highest cumulative score across all three rounds will be crowned the winner!"
        ]
      }
    ],
    generalRules: [
      "Team Size: Exactly 2 Members.",
      "College ID Card is mandatory for all participants.",
      "Teams should report 15 minutes before the event starts.",
      "Malpractice leads to instant disqualification."
    ]
  },

  "tech-connect": {
    id: "tech-connect",
    title: "TECH CONNECT",
    tagline: "Think. Connect. Conquer.",
    category: "Technical",
    badgeClass: "tag-badge",
    teamSize: "2 Members",
    facultyCoordinator: "Ms. P. Akilandeeswari",
    coordinator: "S. Chandralekha",
    registrationFee: "₹300 per participant",
    timing: "Round 1: 11:30 AM | Finals: 02:15 PM",
    description: "A dynamic technical event designed to test participants' observation, logical reasoning, technical knowledge, and lightning-fast associative thinking. Teams identify technical visuals, decipher blurred tech assets, sequence workflows, and answer high-octane rapid-fire questions.",
    rounds: [
      {
        name: "Round 1 – Pixel Hunt",
        desc: "Participants are shown blurred, pixelated, or zoomed-in technical images, logos, hardware gadgets, programming icons, and AI tools.",
        rules: [
          "20 blurred images will be displayed on screen.",
          "Each image shown for 20–30 seconds only.",
          "Answers written on the provided answer sheet.",
          "Top 10 Teams qualify for Round 2."
        ]
      },
      {
        name: "Round 2 – Tech Puzzle Rush",
        desc: "Hands-on puzzle sheet where teams arrange, match, and sequence core computer science & AI concepts.",
        sampleActivities: [
          "Arrange the 7 layers of the OSI Model.",
          "Arrange the Machine Learning pipeline workflow.",
          "Match programming languages with their original creators.",
          "Match algorithmic paradigms with real-world applications.",
          "Sequence the Software Development Life Cycle (SDLC) stages."
        ],
        rules: [
          "Time Limit: 10 minutes.",
          "Bonus points for first team with 100% correct answers.",
          "Top 5 Teams qualify for Round 3."
        ]
      },
      {
        name: "Round 3 – One Minute Challenge",
        desc: "Finalists face a 60-second barrage of direct questions covering general tech, programming, databases, and IT giants.",
        sampleQuestions: [
          "Expand SQL",
          "Name four programming languages created after 1990",
          "What is GitHub?",
          "Name three top cloud service platforms",
          "Who developed Python?",
          "What is the full form of CPU?"
        ],
        rules: [
          "Exactly 60 seconds per team.",
          "One member answers while the teammate may assist.",
          "Passing allowed without score penalty.",
          "Highest cumulative score wins."
        ]
      }
    ],
    generalRules: [
      "Team Size: 2 Members.",
      "College ID card required.",
      "Electronic devices strictly prohibited during the contest."
    ]
  },

  "innovex": {
    id: "innovex",
    title: "INNOVEX",
    tagline: "Where Ideas Turn Into Innovation",
    category: "Technical",
    badgeClass: "tag-badge",
    teamSize: "2 Members",
    facultyCoordinator: "Dr. M. Senthil Kumar",
    coordinator: "V. Kavyaa",
    registrationFee: "₹300 per participant",
    timing: "Phase 1: 11:00 AM | Phase 2: 02:00 PM",
    description: "INNOVEX is an innovation-based technical hack-sprint event that challenges participants to think beyond the ordinary and solve real-world problems using creative, practical, and scalable ideas. Teams receive a spot problem statement, analyze challenges, develop solutions, and pitch before a panel of industry & academic judges.",
    phases: [
      {
        name: "Phase 1 – Idea Sprint (20 Minutes)",
        desc: "Each team is provided with a real-world problem statement on the spot. Teams analyze the problem, formulate an innovative architecture, and develop a structured solution within 20 minutes.",
        deliverables: [
          "Clear problem identification and user pain points.",
          "Proposed novel solution and architecture.",
          "Mechanics of how the solution works.",
          "Societal benefits, market feasibility, and real-world impact."
        ],
        rules: [
          "Top-performing teams will be shortlisted for Phase 2 based on innovation, feasibility, and technical depth."
        ]
      },
      {
        name: "Phase 2 – Innovation Pitch (3–5 Minutes)",
        desc: "Shortlisted teams present their innovative solution on stage before the jury. Teams explain implementation roadmap, tech stack, and answer judge scrutiny.",
        rules: [
          "Presentation Time: 3–5 Minutes per Team.",
          "Judges may ask technical or practical viability questions."
        ]
      }
    ],
    judgingCriteria: [
      "Innovation & Creativity – 30 Marks",
      "Technical Feasibility – 25 Marks",
      "Problem-Solving Approach – 20 Marks",
      "Presentation & Communication – 15 Marks",
      "Team Coordination & Synergies – 10 Marks",
      "Total: 100 Marks"
    ],
    generalRules: [
      "Team Size: Exactly 2 Members.",
      "Problem statement revealed at the start of Phase 1.",
      "Must be original work. Copying existing products leads to disqualification.",
      "No internet or phone access during problem solving unless explicitly permitted."
    ]
  },

  "brand-battle": {
    id: "brand-battle",
    title: "BRAND BATTLE",
    tagline: "Decode the Brands • Rule the Market",
    category: "Non-Technical",
    badgeClass: "tag-badge-purple",
    teamSize: "2 Members",
    facultyCoordinator: "Ms. S. Jeya Rosy & Mrs. A. Sahana Banu",
    coordinator: "J. Ahamed Ashik Deen",
    registrationFee: "₹300 per participant",
    timing: "Afternoon Session • 01:30 PM",
    description: "A fun-filled, competitive corporate and marketing trivia challenge. Test your visual memory, tagline mastery, brand recognition, and marketing flair across fast-paced rounds.",
    rounds: [
      {
        name: "Round 1 – Logo & Tagline Mania",
        desc: "Identify world-renowned tech and corporate brands from minimalist silhouettes, flipped logos, and famous punchlines."
      },
      {
        name: "Round 2 – Ad Jingles & Audio Mascots",
        desc: "Identify memorable brand audio themes, iconic TV ad soundtracks, and mascot quotes."
      },
      {
        name: "Round 3 – Quirky Ad Pitch Challenge",
        desc: "Sell a bizarre or hilarious fictional product on the spot within 90 seconds! Evaluated on humor, persuasiveness, and spontaneity."
      }
    ],
    rules: [
      "Team Size: 2 Members.",
      "Exciting spot rewards and points for witty answers.",
      "Judges' decision on the ad pitch will be final."
    ]
  },

  "cini-connect": {
    id: "cini-connect",
    title: "CINI CONNECT",
    tagline: "Lights • Camera • Connection",
    category: "Non-Technical",
    badgeClass: "tag-badge-purple",
    teamSize: "2 Members",
    facultyCoordinator: "Mr. S. Narendran & Mrs. G. Ramsi",
    coordinator: "Mohammed Askar A",
    registrationFee: "₹300 per participant",
    timing: "Morning Session • 11:30 AM",
    description: "The ultimate entertainment and cinematic showdown for movie buffs! Connect actors, directors, iconic dialogues, hidden frames, and retro-to-modern musical clues.",
    rounds: [
      {
        name: "Round 1 – 4 Pics 1 Movie Connection",
        desc: "Four cryptic image clues displayed on screen. Connect the dots to name the blockbuster film or character."
      },
      {
        name: "Round 2 – BGM & Dialogue Hunt",
        desc: "Reverse-audio cues, iconic background scores, and muffled mass dialogue identification."
      },
      {
        name: "Round 3 – Cinema Grid Finale",
        desc: "Rapid multi-level connection linking crossover directors, composers, and classic cinema trivia."
      }
    ],
    rules: [
      "Team Size: 2 Members.",
      "Tie-breakers will feature sudden-death audio buzzer questions."
    ]
  },

  "voice-vault": {
    id: "voice-vault",
    title: "VOICE VAULT",
    tagline: "Speak Your Mind • Own the Mic",
    category: "Non-Technical",
    badgeClass: "tag-badge-purple",
    teamSize: "1 – 2 Members",
    facultyCoordinator: "Mr. Arivu Pandeeswaran & Mr. K. Elangovan",
    coordinator: "A. Krithik",
    registrationFee: "₹300 per participant",
    timing: "Afternoon Session • 02:00 PM",
    description: "Unleash your vocal prowess, oratory skills, humor, and live communication flair. Step up for RJ Hunt, rapid voice modulation, situational improv, and engaging debates.",
    rounds: [
      {
        name: "Round 1 – RJ / VJ Hunt (On-Air Persona)",
        desc: "Host a 2-minute live radio segment or campus show with energetic banter, sponsor plug, and caller roleplay."
      },
      {
        name: "Round 2 – Voice Modulation & Lip-Sync Improv",
        desc: "Switch tones from dramatic news reader to sports commentator or anime voiceover on the fly."
      },
      {
        name: "Round 3 – Shipwreck / Spot Debate",
        desc: "Convince the captain why your fictional or famous persona deserves the only life jacket on a sinking ship!"
      }
    ],
    rules: [
      "Team Size: 1 or 2 Members.",
      "Creativity, humor, stage presence, and confidence will be rewarded."
    ]
  },

  "e-sports": {
    id: "e-sports",
    title: "E-SPORTS",
    tagline: "Drop In • Squad Up • Dominate",
    category: "Non-Technical",
    badgeClass: "tag-badge-cyan",
    teamSize: "2 Members / Squad",
    facultyCoordinator: "Dept. of AI & DS",
    coordinator: "Student Gaming Desk (AI & DS)",
    registrationFee: "₹300 per participant",
    timing: "Prelims: 11:30 AM | Finals: 02:30 PM",
    description: "Step into the ultimate competitive gaming arena at PHOENIX '27! Battle against top college gamers in high-intensity mobile/PC esports tournaments testing reflexes, tactical coordination, and clutch gameplay for exciting cash prizes.",
    rounds: [
      {
        name: "Round 1 – Qualifier Lobbies",
        desc: "Registered squads/players compete in knockout custom room lobbies. Top-scoring teams based on placement and eliminations advance."
      },
      {
        name: "Round 2 – Semi-Finals Clash",
        desc: "High-stakes bracket matches with strict fair-play monitoring to determine the top finalists."
      },
      {
        name: "Round 3 – Grand Championship Finals",
        desc: "Live showdown on the main arena! Highest cumulative points and Victory Royale / Booyah / Match Wins crown the E-Sports Champions."
      }
    ],
    rules: [
      "Participants must bring their own mobile phones/accessories with the game fully updated.",
      "Use of hacks, mod APKs, emulators (unless specified), triggers, or teaming is strictly prohibited and leads to instant disqualification.",
      "Stable mobile network/hotspot is advised; organizers are not responsible for individual device issues.",
      "Valid College ID card is mandatory and judges' decisions are final."
    ]
  }
};

// Initialize interactive components when DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  initCountdown();
  initParticles();
  initScrollProgress();
  initEventFiltering();
  initFaqAccordion();
  initMobileMenu();
  initRegisterRedirectButtons();
  initBackToTop();
  initCodeProtection();
});

/**
 * Live Countdown Timer to February 5, 2027 (09:00 AM IST)
 */
function initCountdown() {
  const targetDate = new Date("2027-02-05T09:00:00+05:30").getTime();
  
  const daysEl = document.getElementById("timer-days");
  const hoursEl = document.getElementById("timer-hours");
  const minutesEl = document.getElementById("timer-minutes");
  const secondsEl = document.getElementById("timer-seconds");

  if (!daysEl || !hoursEl || !minutesEl || !secondsEl) return;

  function updateTimer() {
    const now = new Date().getTime();
    const distance = targetDate - now;

    if (distance <= 0) {
      daysEl.textContent = "00";
      hoursEl.textContent = "00";
      minutesEl.textContent = "00";
      secondsEl.textContent = "00";
      const banner = document.getElementById("countdown-status");
      if (banner) banner.textContent = "Event is Live Today!";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    daysEl.textContent = String(days).padStart(2, "0");
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateTimer();
  setInterval(updateTimer, 1000);
}

/**
 * Interactive Rising Ember Particles fitting the Phoenix Theme
 */
function initParticles() {
  const canvas = document.getElementById("particles-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  let width = (canvas.width = window.innerWidth);
  let height = (canvas.height = window.innerHeight);

  window.addEventListener("resize", () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const particles = [];
  const maxParticles = Math.min(65, Math.floor(width / 25));

  const colors = [
    "rgba(255, 69, 0, ",
    "rgba(255, 140, 0, ",
    "rgba(255, 180, 50, ",
    "rgba(225, 29, 72, ",
    "rgba(147, 51, 234, "
  ];

  class Particle {
    constructor() {
      this.reset(true);
    }

    reset(initial = false) {
      this.x = Math.random() * width;
      this.y = initial ? Math.random() * height : height + 10;
      this.size = Math.random() * 2.8 + 0.8;
      this.speedY = Math.random() * 0.9 + 0.3;
      this.speedX = (Math.random() - 0.5) * 0.6;
      this.baseAlpha = Math.random() * 0.65 + 0.2;
      this.alpha = this.baseAlpha;
      this.colorPrefix = colors[Math.floor(Math.random() * colors.length)];
      this.decay = Math.random() * 0.003 + 0.001;
    }

    update() {
      this.y -= this.speedY;
      this.x += this.speedX;
      this.alpha -= this.decay;

      if (this.y < -10 || this.alpha <= 0) {
        this.reset();
      }
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fillStyle = this.colorPrefix + this.alpha + ")";
      ctx.shadowBlur = 10;
      ctx.shadowColor = this.colorPrefix + "0.8)";
      ctx.fill();
    }
  }

  for (let i = 0; i < maxParticles; i++) {
    particles.push(new Particle());
  }

  function animate() {
    ctx.clearRect(0, 0, width, height);
    particles.forEach((p) => {
      p.update();
      p.draw();
    });
    requestAnimationFrame(animate);
  }

  animate();
}

/**
 * Top Scroll Progress Indicator
 */
function initScrollProgress() {
  const progressBar = document.getElementById("scroll-progress");
  if (!progressBar) return;

  window.addEventListener("scroll", () => {
    const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrollPos = window.scrollY;
    const progress = totalHeight > 0 ? (scrollPos / totalHeight) * 100 : 0;
    progressBar.style.width = `${progress}%`;
  });
}

/**
 * Event Filtering System (All / Technical / Non-Technical / Flagship)
 */
function initEventFiltering() {
  const filterBtns = document.querySelectorAll(".event-filter-btn");
  const eventCards = document.querySelectorAll(".event-card");

  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active", "bg-orange-500", "text-white");
        b.classList.add("bg-white/5", "text-slate-300");
      });

      btn.classList.add("active", "bg-orange-500", "text-white");
      btn.classList.remove("bg-white/5", "text-slate-300");

      const filter = btn.getAttribute("data-filter");

      eventCards.forEach((card) => {
        const category = card.getAttribute("data-category");
        if (filter === "all" || category === filter) {
          card.style.display = "flex";
          card.style.opacity = "0";
          setTimeout(() => {
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
          }, 50);
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

/**
 * Open Event Detail Modal with Full Round Breakdown & Rules
 */
function openEventModal(eventId) {
  const data = EVENTS_DATA[eventId];
  if (!data) return;

  const modal = document.getElementById("event-detail-modal");
  const modalContent = document.getElementById("event-modal-body");
  if (!modal || !modalContent) return;

  let bodyHtml = `
    <div class="mb-6 pr-12 flex flex-wrap items-center justify-between gap-3 border-b border-orange-500/20 pb-4">
      <div>
        <span class="inline-block px-3 py-1 text-xs font-bold rounded-full uppercase tracking-wider ${
          data.category === 'Technical' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/40' :
          data.category === 'Flagship' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' :
          'bg-purple-500/20 text-purple-300 border border-purple-500/40'
        }">${data.category} Event</span>
        <h3 class="text-2xl sm:text-3xl font-extrabold text-white mt-1">${data.title}</h3>
        <p class="text-orange-300 font-medium italic text-sm mt-0.5">"${data.tagline}"</p>
      </div>
      <div class="text-right">
        <span class="text-xs uppercase text-slate-400 block font-semibold">Team Size</span>
        <span class="text-sm font-bold text-white bg-slate-800/80 px-3 py-1 rounded-lg border border-slate-700 inline-block mt-0.5">👥 ${data.teamSize}</span>
        ${data.facultyCoordinator ? `
          <div class="mt-2 text-left sm:text-right">
            <span class="text-[10px] uppercase text-slate-400 block font-semibold">Faculty Coordinator</span>
            <span class="text-xs font-bold text-amber-300">${data.facultyCoordinator}</span>
          </div>
        ` : ''}
        ${data.coordinator ? `
          <div class="mt-1.5 text-left sm:text-right">
            <span class="text-[10px] uppercase text-slate-400 block font-semibold">Student Coordinator</span>
            <span class="text-xs font-bold text-orange-400">${data.coordinator}</span>
          </div>
        ` : ''}
      </div>
    </div>

    <div class="space-y-6 text-slate-300 text-sm sm:text-base">
      <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <h4 class="text-orange-400 font-bold mb-2 flex items-center gap-2">
          <span>📋</span> Event Overview
        </h4>
        <p class="leading-relaxed text-slate-300">${data.description}</p>
      </div>
  `;

  // If paper presentation domains
  if (data.domains) {
    bodyHtml += `
      <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <h4 class="text-amber-400 font-bold mb-3 flex items-center gap-2">
          <span>🎯</span> Paper Presentation Topics (${data.domains.length})
        </h4>
        <ul class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm">
          ${data.domains.map(d => `<li class="flex items-start gap-2 bg-slate-800/50 px-3 py-2 rounded-lg border border-slate-700/60"><span class="text-amber-400 mt-0.5">⚡</span><span>${d}</span></li>`).join('')}
        </ul>
      </div>
    `;
  }

  // If rounds are defined
  if (data.rounds && data.rounds.length > 0) {
    bodyHtml += `
      <div>
        <h4 class="text-orange-400 font-bold text-lg mb-3 flex items-center gap-2">
          <span>⚔️</span> Competition Rounds & Structure
        </h4>
        <div class="space-y-4">
    `;

    data.rounds.forEach((round, idx) => {
      bodyHtml += `
        <div class="bg-slate-900/70 p-4 rounded-xl border border-orange-500/20">
          <div class="flex items-center justify-between mb-2">
            <h5 class="text-white font-bold text-base flex items-center gap-2">
              <span class="w-6 h-6 rounded-full bg-orange-500/30 text-orange-400 text-xs flex items-center justify-center font-bold">${idx + 1}</span>
              ${round.name}
            </h5>
          </div>
          <p class="text-slate-300 text-sm mb-3">${round.desc}</p>
      `;

      if (round.topics) {
        bodyHtml += `
          <div class="mb-3">
            <span class="text-xs font-semibold text-orange-300 uppercase tracking-wide block mb-1">Key Topics:</span>
            <div class="flex flex-wrap gap-1.5">
              ${round.topics.map(t => `<span class="text-xs bg-slate-800 text-slate-200 px-2.5 py-1 rounded-md border border-slate-700">${t}</span>`).join('')}
            </div>
          </div>
        `;
      }

      if (round.sampleActivities) {
        bodyHtml += `
          <div class="mb-3">
            <span class="text-xs font-semibold text-orange-300 uppercase tracking-wide block mb-1">Sample Activities:</span>
            <ul class="text-xs space-y-1 text-slate-300 pl-4 list-disc">
              ${round.sampleActivities.map(act => `<li>${act}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      if (round.sampleQuestions) {
        bodyHtml += `
          <div class="mb-3">
            <span class="text-xs font-semibold text-orange-300 uppercase tracking-wide block mb-1">Sample Questions:</span>
            <ul class="text-xs space-y-1 text-slate-300 pl-4 list-disc">
              ${round.sampleQuestions.map(q => `<li>${q}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      if (round.rules) {
        bodyHtml += `
          <div>
            <span class="text-xs font-semibold text-slate-400 uppercase tracking-wide block mb-1">Round Rules:</span>
            <ul class="text-xs space-y-1 text-slate-300 pl-4 list-disc">
              ${round.rules.map(r => `<li>${r}</li>`).join('')}
            </ul>
          </div>
        `;
      }

      bodyHtml += `</div>`;
    });

    bodyHtml += `</div></div>`;
  }

  // If phases are defined (e.g., Innovex)
  if (data.phases && data.phases.length > 0) {
    bodyHtml += `
      <div>
        <h4 class="text-orange-400 font-bold text-lg mb-3 flex items-center gap-2">
          <span>💡</span> Innovation Sprint Phases
        </h4>
        <div class="space-y-4">
          ${data.phases.map((ph, idx) => `
            <div class="bg-slate-900/70 p-4 rounded-xl border border-orange-500/20">
              <h5 class="text-white font-bold text-base mb-1.5 flex items-center gap-2">
                <span class="w-6 h-6 rounded-full bg-orange-500/30 text-orange-400 text-xs flex items-center justify-center font-bold">${idx + 1}</span>
                ${ph.name}
              </h5>
              <p class="text-slate-300 text-sm mb-3">${ph.desc}</p>
              ${ph.deliverables ? `
                <div class="mb-2">
                  <span class="text-xs font-semibold text-orange-300 uppercase tracking-wide block mb-1">Deliverables to Explain:</span>
                  <ul class="text-xs space-y-1 text-slate-300 pl-4 list-disc">
                    ${ph.deliverables.map(d => `<li>${d}</li>`).join('')}
                  </ul>
                </div>
              ` : ''}
              ${ph.rules ? `
                <ul class="text-xs space-y-1 text-slate-300 pl-4 list-disc">
                  ${ph.rules.map(r => `<li>${r}</li>`).join('')}
                </ul>
              ` : ''}
            </div>
          `).join('')}
        </div>
      </div>
    `;
  }

  // Judging criteria
  if (data.judgingCriteria) {
    bodyHtml += `
      <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <h4 class="text-orange-400 font-bold mb-2 flex items-center gap-2">
          <span>⚖️</span> Judging & Evaluation Criteria
        </h4>
        <ul class="space-y-1.5 text-sm text-slate-300 pl-4 list-disc">
          ${data.judgingCriteria.map(jc => `<li>${jc}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  // Rules list
  if (data.rules || data.generalRules) {
    const list = data.rules || data.generalRules;
    bodyHtml += `
      <div class="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
        <h4 class="text-orange-400 font-bold mb-2 flex items-center gap-2">
          <span>📜</span> General Rules & Conduct
        </h4>
        <ul class="space-y-1.5 text-sm text-slate-300 pl-4 list-disc">
          ${list.map(r => `<li>${r}</li>`).join('')}
        </ul>
      </div>
    `;
  }

  bodyHtml += `
    <div class="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
      <div>
        <p class="text-xs text-slate-400">Symposium Date: <strong class="text-white">February 5, 2027</strong></p>
        <p class="text-xs text-orange-400 font-semibold">Registration Fee: ₹300 per participant (Includes Lunch & Certificate)</p>
        <p class="text-[11px] text-slate-400 mt-1">
          Registration Queries: <strong class="text-slate-200">Rithika</strong> (<a href="tel:+918637421288" class="text-orange-400 hover:underline">8637421288</a>) • <strong class="text-slate-200">Madhu Priya Lakshimi</strong> (<a href="tel:+917530012850" class="text-orange-400 hover:underline">7530012850</a>)
        </p>
      </div>
      <a href="${REGISTRATION_FORM_URL}" target="_blank" rel="noopener noreferrer" 
         class="w-full sm:w-auto px-6 py-3 rounded-xl btn-phoenix-primary font-bold text-center text-white flex items-center justify-center gap-2 shadow-lg">
        <span>Proceed to Register</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
      </a>
    </div>
  `;

  modalContent.innerHTML = bodyHtml;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closeEventModal() {
  const modal = document.getElementById("event-detail-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
}

/**
 * Official Poster Preview Modal
 */
function openPosterModal() {
  const modal = document.getElementById("poster-modal");
  if (!modal) return;
  modal.classList.remove("hidden");
  modal.classList.add("flex");
  document.body.style.overflow = "hidden";
}

function closePosterModal() {
  const modal = document.getElementById("poster-modal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
  document.body.style.overflow = "auto";
}

/**
 * FAQ Accordion Toggle
 */
function initFaqAccordion() {
  const faqItems = document.querySelectorAll(".accordion-item");
  faqItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const content = item.querySelector(".accordion-content");

    if (!header || !content) return;

    header.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all other accordions
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        const otherContent = otherItem.querySelector(".accordion-content");
        if (otherContent) otherContent.style.maxHeight = null;
      });

      if (!isActive) {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + 30 + "px";
      }
    });
  });
}

/**
 * Mobile Navigation Menu
 */
function initMobileMenu() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const closeBtn = document.getElementById("mobile-menu-close");
  const menuLinks = document.querySelectorAll(".mobile-nav-link");

  if (!toggleBtn || !mobileMenu) return;

  function openMenu() {
    mobileMenu.classList.remove("hidden");
    mobileMenu.classList.add("flex");
    document.body.style.overflow = "hidden";
  }

  function closeMenu() {
    mobileMenu.classList.add("hidden");
    mobileMenu.classList.remove("flex");
    document.body.style.overflow = "auto";
  }

  toggleBtn.addEventListener("click", openMenu);
  if (closeBtn) closeBtn.addEventListener("click", closeMenu);

  menuLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });
}

/**
 * Attach Registration Link to all dynamic register triggers
 */
function initRegisterRedirectButtons() {
  const registerButtons = document.querySelectorAll(".register-redirect-btn");
  registerButtons.forEach((btn) => {
    btn.setAttribute("href", REGISTRATION_FORM_URL);
    btn.setAttribute("target", "_blank");
    btn.setAttribute("rel", "noopener noreferrer");
  });
}

/**
 * Back to Top Button
 */
function initBackToTop() {
  const btn = document.getElementById("back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", () => {
    if (window.scrollY > 400) {
      btn.classList.remove("opacity-0", "pointer-events-none");
      btn.classList.add("opacity-100", "pointer-events-auto");
    } else {
      btn.classList.remove("opacity-100", "pointer-events-auto");
      btn.classList.add("opacity-0", "pointer-events-none");
    }
  });

  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

// Close modals when pressing Escape key
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeEventModal();
    closePosterModal();
  }
});

/**
 * Source Code & Inspection Protection
 * Disables right-click, DevTools shortcuts, view-source shortcuts, and dragging
 */
let securityToastTimeout = null;

function showSecurityToast(message) {
  const toast = document.getElementById("security-toast");
  const msgEl = document.getElementById("security-toast-msg");
  if (!toast) return;

  if (msgEl && message) {
    msgEl.textContent = message;
  }

  toast.classList.add("show");

  if (securityToastTimeout) clearTimeout(securityToastTimeout);
  securityToastTimeout = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function initCodeProtection() {
  // 1. Disable Right Click Context Menu
  document.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    showSecurityToast("Right-click is disabled to protect symposium source code.");
    return false;
  });

  // 2. Disable Keyboard Shortcuts (F12, Ctrl+U, Ctrl+Shift+I/J/C, Ctrl+S)
  window.addEventListener("keydown", (e) => {
    const isCtrlOrMeta = e.ctrlKey || e.metaKey;
    const key = e.key ? e.key.toUpperCase() : "";
    const keyCode = e.keyCode || e.which;

    // F12 key
    if (key === "F12" || keyCode === 123) {
      e.preventDefault();
      e.stopPropagation();
      showSecurityToast("Developer tools shortcut (F12) is disabled.");
      return false;
    }

    // Ctrl+Shift+I / Ctrl+Shift+J / Ctrl+Shift+C (Inspect / Console)
    if (isCtrlOrMeta && e.shiftKey && (key === "I" || key === "J" || key === "C" || keyCode === 73 || keyCode === 74 || keyCode === 67)) {
      e.preventDefault();
      e.stopPropagation();
      showSecurityToast("Inspect Element and DevTools shortcuts are disabled.");
      return false;
    }

    // Ctrl+U (View Page Source)
    if (isCtrlOrMeta && (key === "U" || keyCode === 85)) {
      e.preventDefault();
      e.stopPropagation();
      showSecurityToast("Viewing source code (Ctrl+U) is restricted.");
      return false;
    }

    // Ctrl+S (Save Page)
    if (isCtrlOrMeta && (key === "S" || keyCode === 83)) {
      e.preventDefault();
      e.stopPropagation();
      showSecurityToast("Saving page source is disabled.");
      return false;
    }
  }, true);

  // 3. Disable image dragging
  document.addEventListener("dragstart", (e) => {
    e.preventDefault();
    return false;
  });

  // 4. Security Console Notice
  try {
    console.clear();
    console.log(
      "%c🔥 PHOENIX '27 - Sethu Institute of Technology",
      "color: #ff5e00; font-size: 22px; font-weight: 900; padding: 4px;"
    );
    console.log(
      "%c⚠️ Notice: Source code inspection and asset reproduction are protected for this symposium.",
      "color: #ffaa00; font-size: 13px; font-weight: 600;"
    );
    console.log(
      "%cDepartment of Artificial Intelligence & Data Science",
      "color: #38bdf8; font-size: 11px;"
    );
  } catch (err) {}
}
