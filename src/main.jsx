import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  SiCss,
  SiDocker,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiNodedotjs,
  SiPhp,
  SiReact,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import Lanyard from "./components/Lanyard/Lanyard.jsx";
import LogoLoop from "./components/LogoLoop/LogoLoop.jsx";

const TECH_ROW_ONE = [
  { node: <SiHtml5 />, title: "HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML" },
  { node: <SiCss />, title: "CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS" },
  { node: <SiJavascript />, title: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript" },
  { node: <SiReact />, title: "React", href: "https://react.dev" },
  { node: <SiNodedotjs />, title: "Node.js", href: "https://nodejs.org" },
  { node: <SiPhp />, title: "PHP", href: "https://www.php.net" },
  { node: <SiMysql />, title: "MySQL", href: "https://www.mysql.com" },
];

const TECH_ROW_TWO = [
  { node: <SiFlutter />, title: "Flutter", href: "https://flutter.dev" },
  { node: <SiFirebase />, title: "Firebase", href: "https://firebase.google.com" },
  { node: <SiDocker />, title: "Docker", href: "https://www.docker.com" },
  { node: <SiGit />, title: "Git", href: "https://git-scm.com" },
  { node: <SiGithub />, title: "GitHub", href: "https://github.com" },
  { node: <VscVscode />, title: "VS Code", href: "https://code.visualstudio.com" },
];

function TechLogoLoop() {
  return (
    <div className="tech-logo-loops">
      <LogoLoop
        logos={TECH_ROW_ONE}
        speed={100}
        direction="left"
        logoHeight={40}
        gap={48}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        ariaLabel="Core technologies"
      />
      <LogoLoop
        logos={TECH_ROW_TWO}
        speed={80}
        direction="right"
        logoHeight={40}
        gap={48}
        hoverSpeed={0}
        scaleOnHover
        fadeOut
        ariaLabel="Tools and platforms"
      />
    </div>
  );
}

function AboutLanyard() {
  useEffect(() => {
    const about = document.getElementById("about");
    const mount = document.getElementById("about-lanyard");
    if (!about || !mount) return;

    let revealed = false;
    const reveal = () => {
      if (revealed) return;
      revealed = true;
      mount.classList.add("is-falling-in");
    };

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reduceMotion) {
      reveal();
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) reveal();
      },
      { threshold: 0, rootMargin: "200px 0px 200px 0px" }
    );

    observer.observe(about);
    observer.observe(mount);

    // Fallback so it never stays invisible
    const fallback = window.setTimeout(reveal, 1200);

    const onScroll = () => {
      const rect = about.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) reveal();
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.clearTimeout(fallback);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <Lanyard
      position={[0, 0.4, 19]}
      gravity={[0, -40, 0]}
      fov={18}
      transparent
      frontImage="/assets/antonette-about.png"
      backImage="/assets/antonette-about.png"
      imageFit="contain"
      lanyardWidth={1.1}
      bandOffset={[0.2, 7.6, 0]}
      ropeLength={2.45}
    />
  );
}

const lanyardMount = document.getElementById("about-lanyard");
if (lanyardMount) {
  createRoot(lanyardMount).render(
    <StrictMode>
      <AboutLanyard />
    </StrictMode>
  );
}

const techMount = document.getElementById("tech-scroll");
if (techMount) {
  createRoot(techMount).render(
    <StrictMode>
      <TechLogoLoop />
    </StrictMode>
  );
}
