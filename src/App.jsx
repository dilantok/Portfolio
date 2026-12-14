import React, { useRef, useState } from "react";

const BASE = import.meta.env.BASE_URL;

const links = [
  { label: "Resume", href: "#summary" },
  { label: "GitHub", href: "https://github.com/dilantok" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/dilan-t-6bb922293/" },
  { label: "Pixilart", href: "https://www.pixilart.com/ddln" },
];

const tabs = ["About Me", "Projects"];

const projects = [
  {
    title: "ATLAS Heavy Neutral Lepton Research",
    meta: "Final-year research, CERN ATLAS, particle physics, machine learning",
    text: "For my final-year project at the University of Sussex, I am working with the ATLAS HNL analysis team on Run 3 data. I am learning the existing analysis pipeline and developing a machine learning approach to support the search for heavy neutral leptons.",
    skills: ["Python", "Machine learning", "Research collaboration"],
  },
  {
    title: "Altean",
    meta: "Raspberry Pi 3B+, ESP32, Python, Pygame",
    text: "A portable astronomy and study companion I am building with a 3.5-inch touchscreen and ESP32 button controller. It combines a sky map for Düzce, a Pomodoro timer, and a local music player in a space-themed interface.",
    skills: ["Embedded systems", "Raspberry Pi", "ESP32 integration"],
    link: "https://github.com/dilantok/Altean",
  },
  {
    title: "Study Companion Robot",
    meta: "ESP32, SH1106 OLED, Bluetooth, C/C++",
    text: "A small embedded study buddy built with an ESP32 and OLED display. I designed the menu navigation, button input, Pomodoro-style timer, Bluetooth timer control, and a playful fortune-telling mode for exam questions.",
    skills: ["Embedded C/C++", "Hardware prototyping", "Menu logic"],
    link: "https://github.com/dilantok/Study-Companion-Pomodoro-Timer",
  },
  {
    title: "Arduino Radar",
    meta: "Arduino, ultrasonic sensor, servo motor",
    text: "A hardware project that uses an Arduino with an ultrasonic sensor and servo motor to scan the surrounding area like a small radar system. I worked on connecting the sensor and servo, reading distance data, and understanding how hardware input can be turned into a visual interactive project.",
    skills: ["Arduino", "Sensor input", "Servo control"],
    link: "https://github.com/dilantok/Arduino-Radar-",
  },
  {
    title: "Digital Cluedo Game",
    meta: "Unity, C#, team project",
    text: "A digital version of Cluedo built with a small team in Unity. I focused on the menu system, UI navigation, screen transitions, and player interaction flows while coordinating with teammates working on game logic and assets.",
    skills: ["Unity UI", "C# interactions", "Teamwork"],
  },
  {
    title: "Algshion",
    meta: "Hult Prize, sustainability, team lead",
    text: "An algae-based textile sustainability project focused on reducing textile waste through alternative materials. I co-founded and led the team, helped refine the pitch and business case, won the Ankara University round, and I am proud that we were selected among the top 6 teams at the Hult Prize Dubai Summit.",
    skills: ["Pitching", "Research", "Leadership"],
  },
];

const App = () => {
  const audioRef = useRef(null);
  const sparkleRef = useRef(null);
  const sparkleTimeoutRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeTab, setActiveTab] = useState("About Me");

  const playSparkle = () => {
    if (!sparkleRef.current) return;

    window.clearTimeout(sparkleTimeoutRef.current);
    sparkleRef.current.pause();
    sparkleRef.current.currentTime = 1;
    sparkleRef.current.volume = 0.45;
    sparkleRef.current.play().catch(() => {});

    sparkleTimeoutRef.current = window.setTimeout(() => {
      if (!sparkleRef.current) return;
      sparkleRef.current.pause();
      sparkleRef.current.currentTime = 1;
    }, 1200);
  };

  const switchTab = (tab) => {
    if (tab !== activeTab) {
      setActiveTab(tab);
      playSparkle();
    }
  };

  const toggleMusic = async () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      return;
    }

    try {
      await audioRef.current.play();
      setIsPlaying(true);
    } catch {
      setIsPlaying(false);
    }
  };

  const renderProjects = () => (
    <section className="project-scene">
      <div className="project-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <h3>{project.title}</h3>
            <p className="project-meta">{project.meta}</p>
            <p>{project.text}</p>
            <div className="project-skills" aria-label={`${project.title} skills`}>
              {project.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            {project.link && (
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                GitHub
              </a>
            )}
          </article>
        ))}
      </div>
    </section>
  );

  const renderHome = () => (
    <div className="portfolio-grid home-layout">
      <aside className="side-stack">
        <button
          className={`profile-player ${isPlaying ? "is-playing" : ""}`}
          type="button"
          onClick={toggleMusic}
          aria-label={isPlaying ? "Pause music" : "Play music"}
        >
          <img src={`${BASE}music.png`} alt="Dilan profile" />
          <span>{isPlaying ? "playing" : "click me"}</span>
        </button>

        <section className="y2k-card skills-card">
          <h2>Technical Skills</h2>
          <p>
            <span className="skill-label">Programming:</span>
            <br />
            Python, C/C++, Java, SQL
          </p>
          <p>
            <span className="skill-label">Embedded:</span>
            <br />
            ESP32, Raspberry Pi, Arduino, OLED
          </p>
          <p>
            <span className="skill-label">Tools:</span>
            <br />
            Git, Linux, PyTorch, scikit-learn
          </p>
        </section>
      </aside>

      <section className="content-stack">
        <section className="y2k-card wide-card" id="summary">
          <h2>Summary</h2>
          <p>
            Hi, I'm Dilan, a final-year Computer Science and Artificial Intelligence student at the University of Sussex. I enjoy building things that connect software with the physical world, especially in embedded systems, robotics, and machine learning.
          </p>
          <p>
            My final-year research is with the CERN ATLAS HNL analysis team. Alongside it, I am building Altean, a Raspberry Pi and ESP32 astronomy and study companion.
          </p>
        </section>

        <section className="y2k-card wide-card">
          <h2>Currently</h2>
          <p>
            I am working on my final-year ATLAS research and exploring how machine learning can fit into an existing particle physics analysis. I am also developing Altean on Raspberry Pi, bringing together a sky map, a study timer, music, and physical ESP32 controls.
          </p>
        </section>
      </section>

      <aside className="side-stack socials-stack">
        <nav className="main-links" aria-label="Portfolio links">
          <span className="socials-title">Socials</span>
          {links.filter((link) => link.label !== "Resume").map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={link.href.startsWith("http") ? "noreferrer" : undefined}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <section className="y2k-card status-card">
          <img className="status-emoji" src={`${BASE}status-girl.png`} alt="" aria-hidden="true" />
          <h2>Status</h2>
          <p>
            <span className="skill-label">Mode:</span> Final year at Sussex; researching and building.
          </p>
          <p>
            <span className="skill-label">Focus:</span> Machine learning for ATLAS and hands-on embedded systems.
          </p>
          <p>
            <span className="skill-label">Next:</span> Develop Altean further and deepen my robotics and ML skills.
          </p>
        </section>
      </aside>
    </div>
  );

  return (
    <main className="sea-desktop">
      <div className="sparkle-overlay" />
      <div className="sticker starfish starfish-left" />
      <div className="sticker starfish starfish-right" />

      <section className="browser-window" aria-label="Dilan Tok portfolio">
        <div className="browser-tabs">
          <div className="traffic-lights" aria-hidden="true">
            <span />
            <span />
            <span />
          </div>

          {tabs.map((tab) => (
            <button
              key={tab}
              className={`tab ${activeTab === tab ? "active-tab" : ""}`}
              type="button"
              onClick={() => switchTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="browser-toolbar">
          <button
            className="toolbar-arrow"
            type="button"
            onClick={() => switchTab("About Me")}
            aria-label="Go to About Me"
          >
            ←
          </button>
          <button
            className="toolbar-arrow"
            type="button"
            onClick={() => switchTab("Projects")}
            aria-label="Go to Projects"
          >
            →
          </button>
          <span className="toolbar-refresh" aria-hidden="true">↻</span>
          <div className="address-bar">https://dilantok.github.io/Portfolio/</div>
          <span className="toolbar-sparkle" aria-hidden="true">✧</span>
        </div>

        <div className="browser-page">
          <header className="site-header">
            <h1>{activeTab === "Projects" ? "Projects" : "Dilan's Portfolio"}</h1>
          </header>

          {activeTab === "Projects" ? renderProjects() : renderHome()}
        </div>
      </section>

      <audio ref={audioRef} src={`${BASE}music.mp3`} onEnded={() => setIsPlaying(false)} />
      <audio ref={sparkleRef} src={`${BASE}star-sparkle.mp3`} preload="auto" />
    </main>
  );
};

export default App;
