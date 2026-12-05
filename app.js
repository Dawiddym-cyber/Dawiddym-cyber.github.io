const REPOS = [
  {
    name: "GENEVA_AI_Pentest_agent",
    cat: "ai",
    label: "AI & AGENTS",
    lang: "Python · UNIGE",
    desc: "Autonomous AI pentesting agent built during the Advanced Security course at the University of Geneva.",
    url: "https://github.com/Dawiddym-cyber/GENEVA_AI_Pentest_agent",
  },
  {
    name: "ARTEX",
    cat: "ai",
    label: "AI & AGENTS",
    lang: "AI Pentest",
    desc: "AI autonomous penetration testing system (English translation; upstream Autumn-27/ARTEX, AGPL-3.0).",
    url: "https://github.com/Dawiddym-cyber/ARTEX",
  },
  {
    name: "Document-Forgery-Detection-by-Network-Visualisation",
    cat: "osint",
    label: "FORENSICS",
    lang: "Python · Louvain",
    desc: "Detect modified & forged documents across datasets using network visualization and the Louvain algorithm.",
    url: "https://github.com/Dawiddym-cyber/Document-Forgery-Detection-by-Network-Visualisation",
  },
  {
    name: "maposinttool",
    cat: "osint",
    label: "OSINT / GEO",
    lang: "HTML · JS",
    desc: "Visualize device movement trajectories on an interactive map from coordinate OSINT datasets.",
    url: "https://github.com/Dawiddym-cyber/maposinttool",
  },
  {
    name: "CTFTimeBot",
    cat: "ctf",
    label: "CTF BOT",
    lang: "Discord Bot",
    desc: "Automated nightly bot checking CTFtime.org and posting upcoming Capture The Flag events to Discord.",
    url: "https://github.com/Dawiddym-cyber/CTFTimeBot",
  },
  {
    name: "tryhackme_writeups",
    cat: "ctf",
    label: "CTF WRITEUPS",
    lang: "Markdown",
    desc: "Detailed walkthroughs and methodology notes for TryHackMe rooms and offensive security labs.",
    url: "https://github.com/Dawiddym-cyber/tryhackme_writeups",
  },
  {
    name: "ctf-archives",
    cat: "ctf",
    label: "CTF ARCHIVE",
    lang: "Challenges",
    desc: "Curated archive of Capture The Flag challenges for hands-on security practice.",
    url: "https://github.com/Dawiddym-cyber/ctf-archives",
  },
  {
    name: "Metactf_challenges",
    cat: "ctf",
    label: "CTF SCRIPTS",
    lang: "Solver Scripts",
    desc: "Automation and solve scripts written for MetaCTF and Skillbits security challenges.",
    url: "https://github.com/Dawiddym-cyber/Metactf_challenges",
  },
  {
    name: "career-ops",
    cat: "ai",
    label: "AI WORKFLOW",
    lang: "CLI Agents",
    desc: "Open-source AI job search & structured A–F rubric evaluator running inside coding CLIs.",
    url: "https://github.com/Dawiddym-cyber/career-ops",
  },
  {
    name: "claude-code",
    cat: "ai",
    label: "AGENT CLI",
    lang: "TypeScript",
    desc: "Exploration of open-source agentic CLI tool-calling, terminal UI, and LLM harness architecture.",
    url: "https://github.com/Dawiddym-cyber/claude-code",
  },
  {
    name: "terminal-mac",
    cat: "ai",
    label: "DEV TOOL",
    lang: "Terminal",
    desc: "Experimental environment running macOS workflows inside a terminal interface.",
    url: "https://github.com/Dawiddym-cyber/terminal-mac",
  },
  {
    name: "BlueHammer",
    cat: "research",
    label: "RESEARCH ARCHIVE",
    lang: "Advisory",
    desc: "Archived research repository tracking the BlueHammer Windows vulnerability disclosure.",
    url: "https://github.com/Dawiddym-cyber/BlueHammer",
  },
  {
    name: "RedSun",
    cat: "research",
    label: "RESEARCH ARCHIVE",
    lang: "Advisory",
    desc: "Archived vulnerability research reference for Red Sun security analysis.",
    url: "https://github.com/Dawiddym-cyber/RedSun",
  },
  {
    name: "YellowKey",
    cat: "research",
    label: "RESEARCH ARCHIVE",
    lang: "BitLocker",
    desc: "Archived research repository examining the YellowKey BitLocker bypass vulnerability.",
    url: "https://github.com/Dawiddym-cyber/YellowKey",
  },
  {
    name: "UnDefend",
    cat: "research",
    label: "RESEARCH ARCHIVE",
    lang: "Windows",
    desc: "Archived security research repository studying Windows Defender availability edge cases.",
    url: "https://github.com/Dawiddym-cyber/UnDefend",
  },
];

const grid = document.getElementById("repo-grid");
const search = document.getElementById("repo-search");
const count = document.getElementById("repo-count");
let activeCat = "all";

function render() {
  const q = search.value.trim().toLowerCase();
  const list = REPOS.filter((r) => {
    if (activeCat !== "all" && r.cat !== activeCat) return false;
    if (!q) return true;
    return `${r.name} ${r.label} ${r.lang} ${r.desc}`.toLowerCase().includes(q);
  });

  count.textContent = `${list.length} repositor${list.length === 1 ? "y" : "ies"}`;
  grid.innerHTML = list
    .map(
      (r) => `
      <a class="repo-card" href="${r.url}" target="_blank" rel="noopener">
        <div>
          <div class="repo-card-top">
            <span class="repo-cat">${r.label}</span>
            <span class="repo-lang">${r.lang}</span>
          </div>
          <div class="repo-title" style="margin-top:8px;">${r.name} ↗</div>
          <div class="repo-desc" style="margin-top:6px;">${r.desc}</div>
        </div>
      </a>
    `,
    )
    .join("");
}

document.querySelectorAll(".filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeCat = btn.dataset.cat;
    render();
  });
});

search.addEventListener("input", render);

const copyBtn = document.getElementById("copy-btn");
const cloneCmd = document.getElementById("clone-cmd");
copyBtn.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cloneCmd.textContent);
    copyBtn.textContent = "Copied!";
    setTimeout(() => (copyBtn.textContent = "Copy"), 1600);
  } catch {
    copyBtn.textContent = "Select & Ctrl+C";
  }
});

render();
