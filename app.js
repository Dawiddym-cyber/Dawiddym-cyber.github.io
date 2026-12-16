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

document.querySelectorAll("#cat-filters .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#cat-filters .filter-btn").forEach((b) => b.classList.remove("active"));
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

const KEYWORDS = [
  {
    "num": "00",
    "kw": "HARNESS",
    "cat": "tech",
    "title": "Top 3 Open-Source LLM Harnesses"
  },
  {
    "num": "01",
    "kw": "OSINT",
    "cat": "cyber",
    "title": "Top 3 Free OSINT Tools — Self-Audit Field Guide"
  },
  {
    "num": "02",
    "kw": "PASSKEY",
    "cat": "cyber",
    "title": "Account Lockdown Playbook (Ditch SMS 2FA)"
  },
  {
    "num": "03",
    "kw": "NMAP",
    "cat": "cyber",
    "title": "Home-Lab Port Scanning & Firewall Audit"
  },
  {
    "num": "04",
    "kw": "WIFI",
    "cat": "cyber",
    "title": "Public Wi-Fi & WireGuard Travel Lockdown"
  },
  {
    "num": "05",
    "kw": "VAULT",
    "cat": "cyber",
    "title": "Zero-Knowledge Password Vaults & Vaultwarden"
  },
  {
    "num": "06",
    "kw": "BREACH",
    "cat": "cyber",
    "title": "Breach Audit & Email Alias Isolation Kit"
  },
  {
    "num": "07",
    "kw": "WIPE",
    "cat": "cyber",
    "title": "Safe Device Resale & Secure Wipe Playbook"
  },
  {
    "num": "08",
    "kw": "SANDBOX",
    "cat": "cyber",
    "title": "Malware Sandbox Inspection Field Guide"
  },
  {
    "num": "09",
    "kw": "PHISHING",
    "cat": "cyber",
    "title": "Homograph & Lookalike Phishing Defense"
  },
  {
    "num": "10",
    "kw": "TAILS",
    "cat": "cyber",
    "title": "Tails OS Bootable Privacy USB Field Guide"
  },
  {
    "num": "11",
    "kw": "HOMELAB",
    "cat": "cyber",
    "title": "Top 3 Self-Hosted Homelab Security Tools"
  },
  {
    "num": "12",
    "kw": "EXIF",
    "cat": "cyber",
    "title": "EXIF Metadata Stripping & Photo Privacy Guide"
  },
  {
    "num": "13",
    "kw": "ENTROPY",
    "cat": "cyber",
    "title": "Password Entropy & Diceware Math Guide"
  },
  {
    "num": "14",
    "kw": "PRIVACY",
    "cat": "cyber",
    "title": "Minimalist Browser Hardening Guide"
  },
  {
    "num": "15",
    "kw": "SECRETS",
    "cat": "cyber",
    "title": "DevSecOps Guide: Stop API Key Leaks on GitHub"
  },
  {
    "num": "16",
    "kw": "LOCALAI",
    "cat": "tech",
    "title": "Local LLM Runners — Hardware & Setup Field Guide"
  },
  {
    "num": "17",
    "kw": "SSD",
    "cat": "tech",
    "title": "NVMe SSD Speed & Health Playbook"
  },
  {
    "num": "18",
    "kw": "CLI",
    "cat": "tech",
    "title": "Modern Rust CLI Stack (5x Terminal Speed)"
  },
  {
    "num": "19",
    "kw": "DNS",
    "cat": "tech",
    "title": "Encrypted DNS (DoH/DoT) & Speed Field Guide"
  },
  {
    "num": "20",
    "kw": "SELFHOST",
    "cat": "tech",
    "title": "Self-Hosted Google & Notion Alternatives"
  },
  {
    "num": "21",
    "kw": "QUIC",
    "cat": "tech",
    "title": "HTTP/3 & QUIC — System Design Field Guide"
  },
  {
    "num": "22",
    "kw": "DOCKER",
    "cat": "tech",
    "title": "Day-1 Docker Homelab Stack (Compose Ready)"
  },
  {
    "num": "23",
    "kw": "GIT",
    "cat": "tech",
    "title": "Visual Git Internals"
  },
  {
    "num": "24",
    "kw": "CODECLI",
    "cat": "tech",
    "title": "Terminal AI Coding Agents — Comparison Guide"
  },
  {
    "num": "25",
    "kw": "RAM",
    "cat": "tech",
    "title": "Dual-Channel RAM & XMP/EXPO Tuning Guide"
  },
  {
    "num": "26",
    "kw": "MONITOR",
    "cat": "tech",
    "title": "Pro System Diagnostics & Malware Hunt Guide"
  },
  {
    "num": "27",
    "kw": "MCP",
    "cat": "tech",
    "title": "MCP (Model Context Protocol) — Builder Field Guide"
  },
  {
    "num": "28",
    "kw": "LINUX",
    "cat": "tech",
    "title": "Revive Any Old Laptop — Ventoy Multi-ISO Guide"
  },
  {
    "num": "29",
    "kw": "WASM",
    "cat": "tech",
    "title": "WebAssembly (Wasm) — Architecture & Demo Guide"
  },
  {
    "num": "30",
    "kw": "AUTOMATE",
    "cat": "tech",
    "title": "Top 3 Self-Hosted Automation Platforms"
  },
  {
    "num": "31",
    "kw": "WIRESHARK",
    "cat": "cyber",
    "title": "Les 3 filtres Wireshark que tout analyste réseau connaît"
  },
  {
    "num": "32",
    "kw": "FFUF",
    "cat": "cyber",
    "title": "Fuzzer des répertoires web à 5 000 requêtes/seconde avec ffuf"
  },
  {
    "num": "33",
    "kw": "CYBERCHEF",
    "cat": "cyber",
    "title": "Décoder n'importe quel payload obfusqué avec CyberChef"
  },
  {
    "num": "34",
    "kw": "FIDO2",
    "cat": "cyber",
    "title": "Pourquoi une clé physique FIDO2 bloque 100% du phishing"
  },
  {
    "num": "35",
    "kw": "FAIL2BAN",
    "cat": "cyber",
    "title": "Bloquer automatiquement les bots SSH sur votre VPS avec Fail2ban"
  },
  {
    "num": "36",
    "kw": "UFW",
    "cat": "cyber",
    "title": "Configurer un pare-feu Linux propre en 3 commandes avec UFW"
  },
  {
    "num": "37",
    "kw": "TRIVY",
    "cat": "cyber",
    "title": "Scanner vos images Docker pour trouver les failles CVE avec Trivy"
  },
  {
    "num": "38",
    "kw": "GITLEAKS",
    "cat": "cyber",
    "title": "Détecter les clés API oubliées dans vos dépôts Git avec Gitleaks"
  },
  {
    "num": "39",
    "kw": "NUCLEI",
    "cat": "cyber",
    "title": "Automatiser la détection de vulnérabilités avec Nuclei"
  },
  {
    "num": "40",
    "kw": "AGE",
    "cat": "cyber",
    "title": "Remplacer GPG par age : chiffrement moderne simple et sûr"
  },
  {
    "num": "41",
    "kw": "LYNIS",
    "cat": "cyber",
    "title": "Auditer la sécurité d'un serveur Linux en 60 secondes avec Lynis"
  },
  {
    "num": "42",
    "kw": "EXIFTOOL",
    "cat": "cyber",
    "title": "Tout ce qu'une simple photo révèle dans ses métadonnées EXIF"
  },
  {
    "num": "43",
    "kw": "DOH",
    "cat": "cyber",
    "title": "Pourquoi votre FAI voit tous vos sites visités sans DNS chiffré"
  },
  {
    "num": "44",
    "kw": "SURICATA",
    "cat": "cyber",
    "title": "Détecter les intrusions réseau en temps réel avec Suricata"
  },
  {
    "num": "45",
    "kw": "WAZUH",
    "cat": "cyber",
    "title": "Déployer un SIEM et XDR open source gratuit chez soi avec Wazuh"
  },
  {
    "num": "46",
    "kw": "GHIDRA",
    "cat": "cyber",
    "title": "Décompiler n'importe quel binaire gratuitement avec Ghidra"
  },
  {
    "num": "47",
    "kw": "VOLATILITY",
    "cat": "cyber",
    "title": "Analyser un dump mémoire RAM en forensics avec Volatility 3"
  },
  {
    "num": "48",
    "kw": "HASHCAT",
    "cat": "cyber",
    "title": "Pourquoi un mot de passe faible tombe en secondes face à Hashcat"
  },
  {
    "num": "49",
    "kw": "BINWALK",
    "cat": "cyber",
    "title": "Extraire le système Linux caché dans un firmware IoT avec Binwalk"
  },
  {
    "num": "50",
    "kw": "KEEPASSXC",
    "cat": "cyber",
    "title": "Sécuriser ses mots de passe hors-ligne avec KeePassXC et un fichier clé"
  },
  {
    "num": "51",
    "kw": "RIPGREP",
    "cat": "tech",
    "title": "Chercher dans un million de lignes de code en 50 ms avec ripgrep"
  },
  {
    "num": "52",
    "kw": "FZF",
    "cat": "tech",
    "title": "Transformer votre terminal avec la recherche floue fzf"
  },
  {
    "num": "53",
    "kw": "TMUX",
    "cat": "tech",
    "title": "Ne plus jamais perdre une session SSH si votre Wi-Fi coupe avec tmux"
  },
  {
    "num": "54",
    "kw": "JQ",
    "cat": "tech",
    "title": "Manipuler et filtrer n'importe quel JSON en ligne de commande avec jq"
  },
  {
    "num": "55",
    "kw": "CADDY",
    "cat": "tech",
    "title": "Obtenir du HTTPS automatique en 3 lignes avec Caddy Server"
  },
  {
    "num": "56",
    "kw": "WIREGUARD",
    "cat": "cyber",
    "title": "Pourquoi WireGuard est 4x plus rapide et plus sûr qu'OpenVPN"
  },
  {
    "num": "57",
    "kw": "LAZYGIT",
    "cat": "tech",
    "title": "Maîtriser Git sans mémoriser 50 commandes grâce à Lazygit"
  },
  {
    "num": "58",
    "kw": "NEOVIM",
    "cat": "tech",
    "title": "Transformer un éditeur terminal en IDE complet avec Neovim"
  },
  {
    "num": "59",
    "kw": "BTOP",
    "cat": "tech",
    "title": "Surveiller CPU, RAM, disques et GPU en temps réel avec btop"
  },
  {
    "num": "60",
    "kw": "NCDU",
    "cat": "tech",
    "title": "Trouver en 5 secondes ce qui remplit votre disque dur avec ncdu"
  },
  {
    "num": "61",
    "kw": "GOBUSTER",
    "cat": "cyber",
    "title": "Trouver les sous-domaines et dossiers cachés avec Gobuster"
  },
  {
    "num": "62",
    "kw": "SQLMAP",
    "cat": "cyber",
    "title": "Comprendre les injections SQL automatisées avec SQLmap"
  },
  {
    "num": "63",
    "kw": "JWT",
    "cat": "cyber",
    "title": "Les 3 erreurs fatales sur les tokens JWT (et comment les auditer)"
  },
  {
    "num": "64",
    "kw": "NIKTO",
    "cat": "cyber",
    "title": "Scanner les mauvaises configs d'un serveur web avec Nikto"
  },
  {
    "num": "65",
    "kw": "SEMGREP",
    "cat": "cyber",
    "title": "Trouver les bugs de sécurité dans votre code avant commit avec Semgrep"
  },
  {
    "num": "66",
    "kw": "MITMPROXY",
    "cat": "cyber",
    "title": "Inspecter et modifier le trafic HTTPS d'une app avec mitmproxy"
  },
  {
    "num": "67",
    "kw": "CROWDSEC",
    "cat": "cyber",
    "title": "Protéger son serveur collectivement contre les attaquants avec CrowdSec"
  },
  {
    "num": "68",
    "kw": "VAULTWARDEN",
    "cat": "cyber",
    "title": "Auto-héberger votre propre gestionnaire Bitwarden léger avec Vaultwarden"
  },
  {
    "num": "69",
    "kw": "ADGUARD",
    "cat": "cyber",
    "title": "Bloquer les pubs et trackers sur tout votre réseau avec AdGuard Home"
  },
  {
    "num": "70",
    "kw": "YARA",
    "cat": "cyber",
    "title": "Chasser les malwares avec vos propres signatures grâce à YARA"
  },
  {
    "num": "71",
    "kw": "CERTBOT",
    "cat": "cyber",
    "title": "Comprendre TLS et obtenir des certificats gratuits avec Let's Encrypt"
  },
  {
    "num": "72",
    "kw": "SSHD",
    "cat": "cyber",
    "title": "Les 4 lignes à ajouter dans sshd_config pour sécuriser votre serveur"
  },
  {
    "num": "73",
    "kw": "SUBFINDER",
    "cat": "cyber",
    "title": "Découvrir tous les sous-domaines d'un domaine passivement avec Subfinder"
  },
  {
    "num": "74",
    "kw": "HTTPX",
    "cat": "cyber",
    "title": "Sonder des milliers d'URLs et détecter leurs technos avec httpx"
  },
  {
    "num": "75",
    "kw": "SHODAN",
    "cat": "cyber",
    "title": "3 requêtes Shodan pour auditer vos serveurs exposés sur Internet"
  },
  {
    "num": "76",
    "kw": "ROOTLESS",
    "cat": "cyber",
    "title": "Pourquoi faire tourner Docker en root est risqué (et le mode Rootless)"
  },
  {
    "num": "77",
    "kw": "RESTIC",
    "cat": "tech",
    "title": "Sauvegardes chiffrées, dédupliquées et rapides avec Restic"
  },
  {
    "num": "78",
    "kw": "RCLONE",
    "cat": "tech",
    "title": "Synchroniser et chiffrer n'importe quel cloud en CLI avec Rclone"
  },
  {
    "num": "79",
    "kw": "SYNCTHING",
    "cat": "tech",
    "title": "Synchroniser vos fichiers entre PC et mobile sans cloud avec Syncthing"
  },
  {
    "num": "80",
    "kw": "OBSIDIAN",
    "cat": "tech",
    "title": "Pourquoi prendre vos notes techniques en Markdown local change tout"
  },
  {
    "num": "81",
    "kw": "UV",
    "cat": "tech",
    "title": "Installer Python et vos paquets 50x plus vite avec uv"
  },
  {
    "num": "82",
    "kw": "RUFF",
    "cat": "tech",
    "title": "Linter et formater 100 000 lignes de Python en 0,2 seconde avec Ruff"
  },
  {
    "num": "83",
    "kw": "PNPM",
    "cat": "tech",
    "title": "Économiser des gigaoctets de node_modules grâce à pnpm"
  },
  {
    "num": "84",
    "kw": "BUN",
    "cat": "tech",
    "title": "Exécuter TypeScript sans compilation préalable avec Bun"
  },
  {
    "num": "85",
    "kw": "NGINX",
    "cat": "tech",
    "title": "Les 3 directives Nginx qui protègent votre serveur en production"
  },
  {
    "num": "86",
    "kw": "TRAEFIK",
    "cat": "tech",
    "title": "Routage automatique de vos conteneurs Docker avec Traefik"
  },
  {
    "num": "87",
    "kw": "GRAFANA",
    "cat": "tech",
    "title": "Visualiser la santé de tous vos serveurs en un dashboard avec Grafana"
  },
  {
    "num": "88",
    "kw": "LOKI",
    "cat": "tech",
    "title": "Centraliser tous les logs de vos conteneurs sans lourdeur avec Loki"
  },
  {
    "num": "89",
    "kw": "KUMA",
    "cat": "tech",
    "title": "Surveiller tous vos sites et APIs gratuitement avec Uptime Kuma"
  },
  {
    "num": "90",
    "kw": "NTFY",
    "cat": "tech",
    "title": "Recevoir une notification push sur votre téléphone depuis un simple curl"
  },
  {
    "num": "91",
    "kw": "OLLAMA",
    "cat": "tech",
    "title": "Faire tourner des LLM puissants en local et hors-ligne avec Ollama"
  },
  {
    "num": "92",
    "kw": "OPENWEBUI",
    "cat": "tech",
    "title": "Avoir une interface type ChatGPT auto-hébergée avec Open WebUI"
  },
  {
    "num": "93",
    "kw": "LLAMACPP",
    "cat": "tech",
    "title": "Exécuter des LLM sur CPU ou petit GPU grâce à llama.cpp et GGUF"
  },
  {
    "num": "94",
    "kw": "VLLM",
    "cat": "tech",
    "title": "Multiplier par 10 le débit de vos LLM en production avec vLLM"
  },
  {
    "num": "95",
    "kw": "QDRANT",
    "cat": "tech",
    "title": "Créer un moteur de recherche sémantique ultra rapide avec Qdrant"
  },
  {
    "num": "96",
    "kw": "WHISPER",
    "cat": "tech",
    "title": "Transcrire n'importe quel audio ou vidéo en local avec Whisper.cpp"
  },
  {
    "num": "97",
    "kw": "PLAYWRIGHT",
    "cat": "tech",
    "title": "Automatiser n'importe quel navigateur et tester vos apps avec Playwright"
  },
  {
    "num": "98",
    "kw": "SQLITE",
    "cat": "tech",
    "title": "Pourquoi SQLite en mode WAL suffit pour 90% des projets web"
  },
  {
    "num": "99",
    "kw": "DUCKDB",
    "cat": "tech",
    "title": "Analyser des fichiers Parquet et CSV de 10 Go en 1 seconde avec DuckDB"
  },
  {
    "num": "100",
    "kw": "PGEXPLAIN",
    "cat": "tech",
    "title": "Diviser par 100 le temps d'une requête PostgreSQL avec EXPLAIN ANALYZE"
  },
  {
    "num": "101",
    "kw": "REDIS",
    "cat": "tech",
    "title": "Utiliser Valkey ou Redis comme file de messages fiable avec les Streams"
  },
  {
    "num": "102",
    "kw": "SYSTEMD",
    "cat": "tech",
    "title": "Lancer n'importe quel script au démarrage et le relancer auto avec systemd"
  },
  {
    "num": "103",
    "kw": "JOURNALCTL",
    "cat": "tech",
    "title": "Diagnostiquer une panne Linux en 10 secondes avec journalctl"
  },
  {
    "num": "104",
    "kw": "RSYNC",
    "cat": "tech",
    "title": "Transférer des gigaoctets entre serveurs sans tout recopier avec rsync"
  },
  {
    "num": "105",
    "kw": "DIRENV",
    "cat": "tech",
    "title": "Charger automatiquement vos variables .env par dossier avec direnv"
  },
  {
    "num": "106",
    "kw": "PRECOMMIT",
    "cat": "tech",
    "title": "Bloquer automatiquement code sale et secrets avant chaque git commit"
  },
  {
    "num": "107",
    "kw": "GHACTIONS",
    "cat": "tech",
    "title": "Automatiser tests, build et déploiement gratuit avec GitHub Actions"
  },
  {
    "num": "108",
    "kw": "ACT",
    "cat": "tech",
    "title": "Tester vos workflows GitHub Actions en local avant de push avec act"
  },
  {
    "num": "109",
    "kw": "JUST",
    "cat": "tech",
    "title": "Remplacer vos Makefiles cryptiques par Just, un task runner moderne"
  },
  {
    "num": "110",
    "kw": "BAT",
    "cat": "tech",
    "title": "Remplacer cat par bat : coloration syntaxique, numéros de ligne et Git"
  },
  {
    "num": "111",
    "kw": "EZA",
    "cat": "tech",
    "title": "Remplacer ls par eza : icônes, arbre Git et permissions lisibles"
  },
  {
    "num": "112",
    "kw": "ZOXIDE",
    "cat": "tech",
    "title": "Naviguer entre vos dossiers 10x plus vite en remplaçant cd par zoxide"
  },
  {
    "num": "113",
    "kw": "STARSHIP",
    "cat": "tech",
    "title": "Un prompt terminal rapide et informatif sur tous vos shells avec Starship"
  },
  {
    "num": "114",
    "kw": "XH",
    "cat": "tech",
    "title": "Tester vos APIs REST plus lisiblement que curl avec xh"
  },
  {
    "num": "115",
    "kw": "MTLS",
    "cat": "cyber",
    "title": "Sécuriser une API interne avec mTLS (authentification mutuelle par certificat)"
  },
  {
    "num": "116",
    "kw": "SYFT",
    "cat": "cyber",
    "title": "Générer la liste complète de vos dépendances (SBOM) avec Syft"
  },
  {
    "num": "117",
    "kw": "COSIGN",
    "cat": "cyber",
    "title": "Signer vos images Docker pour empêcher les injections avec Cosign"
  },
  {
    "num": "118",
    "kw": "HEADSCALE",
    "cat": "cyber",
    "title": "Auto-héberger votre propre réseau mesh privé avec Headscale"
  },
  {
    "num": "119",
    "kw": "POCKETBASE",
    "cat": "tech",
    "title": "Un backend complet en un seul fichier binaire Go avec PocketBase"
  },
  {
    "num": "120",
    "kw": "COOLIFY",
    "cat": "tech",
    "title": "Déployer vos apps comme sur Vercel ou Heroku sur votre propre VPS avec Coolify"
  },
  {
    "num": "121",
    "kw": "NSE",
    "cat": "cyber",
    "title": "Automatiser vos audits réseau avec les scripts NSE de Nmap"
  },
  {
    "num": "122",
    "kw": "TCPDUMP",
    "cat": "cyber",
    "title": "Capturer le trafic réseau sur un serveur sans interface graphique avec tcpdump"
  },
  {
    "num": "123",
    "kw": "SS",
    "cat": "tech",
    "title": "Voir quels processus écoutent sur vos ports Linux avec ss"
  },
  {
    "num": "124",
    "kw": "STRACE",
    "cat": "tech",
    "title": "Comprendre pourquoi un programme plante silencieusement avec strace"
  },
  {
    "num": "125",
    "kw": "LSOF",
    "cat": "tech",
    "title": "Trouver quel processus bloque un fichier ou un port avec lsof"
  },
  {
    "num": "126",
    "kw": "PERF",
    "cat": "tech",
    "title": "Trouver exactement quelle fonction ralentit votre programme avec FlameGraph"
  },
  {
    "num": "127",
    "kw": "HYPERFINE",
    "cat": "tech",
    "title": "Comparer la vitesse de deux commandes avec rigueur grâce à Hyperfine"
  },
  {
    "num": "128",
    "kw": "FD",
    "cat": "tech",
    "title": "Chercher des fichiers 10x plus simplement que find avec fd"
  },
  {
    "num": "129",
    "kw": "TLDR",
    "cat": "tech",
    "title": "Des pages man courtes avec de vrais exemples grâce à tldr"
  },
  {
    "num": "130",
    "kw": "DELTA",
    "cat": "tech",
    "title": "Rendre vos git diff magnifiques et lisibles avec Delta"
  },
  {
    "num": "131",
    "kw": "LAZYDOCKER",
    "cat": "tech",
    "title": "Gérer tous vos conteneurs, logs et volumes Docker au clavier avec Lazydocker"
  },
  {
    "num": "132",
    "kw": "DIVE",
    "cat": "tech",
    "title": "Réduire de 80% la taille de vos images Docker avec Dive"
  },
  {
    "num": "133",
    "kw": "DISTROLESS",
    "cat": "cyber",
    "title": "Pourquoi vos conteneurs en prod ne devraient contenir ni bash ni curl"
  },
  {
    "num": "134",
    "kw": "K9S",
    "cat": "tech",
    "title": "Piloter un cluster Kubernetes au clavier 10x plus vite avec k9s"
  },
  {
    "num": "135",
    "kw": "OPENTOFU",
    "cat": "tech",
    "title": "Gérer toute votre infrastructure en code (IaC) avec OpenTofu"
  },
  {
    "num": "136",
    "kw": "ANSIBLE",
    "cat": "tech",
    "title": "Configurer 50 serveurs Linux en une seule commande avec Ansible"
  },
  {
    "num": "137",
    "kw": "FFMPEG",
    "cat": "tech",
    "title": "Les 3 commandes FFmpeg qui remplacent la moitié des logiciels vidéo"
  },
  {
    "num": "138",
    "kw": "YTDLP",
    "cat": "tech",
    "title": "Archiver proprement des vidéos et sous-titres en CLI avec yt-dlp"
  },
  {
    "num": "139",
    "kw": "PANDOC",
    "cat": "tech",
    "title": "Convertir Markdown, PDF, Word et HTML en une ligne avec Pandoc"
  },
  {
    "num": "140",
    "kw": "MERMAID",
    "cat": "tech",
    "title": "Dessiner des schémas d'architecture en code directement dans Git avec Mermaid"
  },
  {
    "num": "141",
    "kw": "ARGON2",
    "cat": "cyber",
    "title": "Pourquoi vos mots de passe doivent être hachés avec Argon2id et rien d'autre"
  },
  {
    "num": "142",
    "kw": "CORS",
    "cat": "cyber",
    "title": "Comprendre CORS en 40 secondes (et l'erreur de config qui ouvre vos APIs)"
  },
  {
    "num": "143",
    "kw": "CSP",
    "cat": "cyber",
    "title": "Bloquer 95% des attaques XSS avec un en-tête Content-Security-Policy"
  },
  {
    "num": "144",
    "kw": "SSRF",
    "cat": "cyber",
    "title": "Comment une simple URL d'avatar permet d'attaquer votre réseau interne (SSRF)"
  },
  {
    "num": "145",
    "kw": "IDOR",
    "cat": "cyber",
    "title": "La faille la plus fréquente en API : changer ?id=42 en ?id=43 (IDOR)"
  },
  {
    "num": "146",
    "kw": "GRYPE",
    "cat": "cyber",
    "title": "Auditer les vulnérabilités d'un projet ou conteneur en 5 secondes avec Grype"
  },
  {
    "num": "147",
    "kw": "EXITNODE",
    "cat": "cyber",
    "title": "Utiliser votre serveur ou box maison comme VPN de sortie avec un Exit Node"
  },
  {
    "num": "148",
    "kw": "SSHAGENT",
    "cat": "cyber",
    "title": "Rebondir sur un serveur privé sans jamais copier sa clé privée avec ProxyJump"
  },
  {
    "num": "149",
    "kw": "GITSIGN",
    "cat": "cyber",
    "title": "Signer vos commits Git avec votre clé SSH pour prouver votre identité"
  },
  {
    "num": "150",
    "kw": "CAPABILITIES",
    "cat": "cyber",
    "title": "Donner un seul privilège à un binaire sans le passer root avec setcap"
  },
  {
    "num": "151",
    "kw": "FIREJAIL",
    "cat": "cyber",
    "title": "Isoler n'importe quel programme douteux sous Linux avec Firejail"
  },
  {
    "num": "152",
    "kw": "BUBBLEWRAP",
    "cat": "cyber",
    "title": "Comment Flatpak isole vos applications Linux sans root avec Bubblewrap"
  },
  {
    "num": "153",
    "kw": "TOR",
    "cat": "cyber",
    "title": "Comment Tor contourne la censure réseau grâce aux ponts obfs4 et Snowflake"
  },
  {
    "num": "154",
    "kw": "GPGCARD",
    "cat": "cyber",
    "title": "Stocker sa clé privée SSH et PGP dans une puce matérielle sans jamais l'exporter"
  },
  {
    "num": "155",
    "kw": "CLAMAV",
    "cat": "cyber",
    "title": "Scanner automatiquement les fichiers uploadés sur votre serveur avec ClamAV"
  },
  {
    "num": "156",
    "kw": "AMASS",
    "cat": "cyber",
    "title": "Cartographier tout l'AS et les domaines d'une entreprise avec OWASP Amass"
  },
  {
    "num": "157",
    "kw": "KATANA",
    "cat": "cyber",
    "title": "Crawler même les applications JavaScript modernes pour l'audit avec Katana"
  },
  {
    "num": "158",
    "kw": "RUSTSCAN",
    "cat": "cyber",
    "title": "Pourquoi RustScan trouve tous les ports ouverts en 3 secondes avant Nmap"
  },
  {
    "num": "159",
    "kw": "TSHARK",
    "cat": "cyber",
    "title": "Extraire automatiquement fichiers et identifiants d'un PCAP avec TShark"
  },
  {
    "num": "160",
    "kw": "STEGSOLVE",
    "cat": "cyber",
    "title": "Comment détecter des données cachées dans les PNG et JPEG en forensics"
  },
  {
    "num": "161",
    "kw": "SPECTRO",
    "cat": "cyber",
    "title": "Voir des messages secrets cachés dans le spectrogramme d'un fichier audio"
  },
  {
    "num": "162",
    "kw": "RIZIN",
    "cat": "cyber",
    "title": "Désassembler et analyser un binaire ELF en terminal avec Rizin et Cutter"
  },
  {
    "num": "163",
    "kw": "PWNTOOLS",
    "cat": "cyber",
    "title": "Automatiser vos scripts réseau et exploits binaires en Python avec pwntools"
  },
  {
    "num": "164",
    "kw": "FRIDA",
    "cat": "cyber",
    "title": "Inspecter et contourner le SSL Pinning d'une app mobile en lab avec Frida"
  },
  {
    "num": "165",
    "kw": "JADX",
    "cat": "cyber",
    "title": "Décompiler n'importe quel APK Android en code Java lisible avec JADX"
  },
  {
    "num": "166",
    "kw": "TUNNEL",
    "cat": "tech",
    "title": "Exposer un serveur local en HTTPS sans ouvrir aucun port sur votre box"
  },
  {
    "num": "167",
    "kw": "PANGOLIN",
    "cat": "tech",
    "title": "L'alternative 100% open source à Cloudflare Tunnel sur votre propre VPS"
  },
  {
    "num": "168",
    "kw": "HOMEPAGE",
    "cat": "tech",
    "title": "Créer un tableau de bord propre pour tous vos services Docker avec Homepage"
  },
  {
    "num": "169",
    "kw": "DOZZLE",
    "cat": "tech",
    "title": "Voir tous vos logs Docker en direct dans le navigateur en 10 Mo de RAM avec Dozzle"
  },
  {
    "num": "170",
    "kw": "DIUN",
    "cat": "tech",
    "title": "Être alerté dès qu'une mise à jour de sécurité sort sur vos images Docker avec Diun"
  },
  {
    "num": "171",
    "kw": "PROXMOX",
    "cat": "tech",
    "title": "Transformer un vieux PC en serveur de virtualisation pro avec Proxmox VE"
  },
  {
    "num": "172",
    "kw": "AUTHENTIK",
    "cat": "cyber",
    "title": "Ajouter du SSO, 2FA et Passkeys devant toutes vos apps internes avec Authentik"
  },
  {
    "num": "173",
    "kw": "IMMICH",
    "cat": "tech",
    "title": "L'alternative open source à Google Photos auto-hébergée avec IA locale : Immich"
  },
  {
    "num": "174",
    "kw": "PAPERLESS",
    "cat": "tech",
    "title": "Numériser, classer et retrouver toutes vos factures PDF par OCR avec Paperless-ngx"
  },
  {
    "num": "175",
    "kw": "STIRLINGPDF",
    "cat": "tech",
    "title": "Fusionner, signer, nettoyer et convertir vos PDF en local sans site douteux"
  },
  {
    "num": "176",
    "kw": "EXCALIDRAW",
    "cat": "tech",
    "title": "Dessiner des schémas tech propres style tableau blanc avec Excalidraw"
  },
  {
    "num": "177",
    "kw": "ZSTD",
    "cat": "tech",
    "title": "Pourquoi Zstandard (zstd) remplace gzip partout pour la compression"
  },
  {
    "num": "178",
    "kw": "CARGOAUDIT",
    "cat": "cyber",
    "title": "Vérifier toutes les failles de vos crates Rust en 1 seconde avec cargo-audit"
  },
  {
    "num": "179",
    "kw": "PIPAUDIT",
    "cat": "cyber",
    "title": "Scanner vos dépendances Python contre les CVE connues avec pip-audit"
  },
  {
    "num": "180",
    "kw": "BANDIT",
    "cat": "cyber",
    "title": "Détecter les failles classiques dans votre code Python avec Bandit"
  },
  {
    "num": "181",
    "kw": "GITBISECT",
    "cat": "tech",
    "title": "Retrouver le commit exact qui a cassé votre app en 5 étapes avec git bisect"
  },
  {
    "num": "182",
    "kw": "WORKTREE",
    "cat": "tech",
    "title": "Travailler sur 2 branches en parallèle sans git stash grâce à git worktree"
  },
  {
    "num": "183",
    "kw": "SSHMUX",
    "cat": "tech",
    "title": "Rendre vos connexions SSH répétées instantanées avec ControlMaster"
  },
  {
    "num": "184",
    "kw": "TIMER",
    "cat": "tech",
    "title": "Pourquoi remplacer vos vieux crontabs par les systemd timers sous Linux"
  },
  {
    "num": "185",
    "kw": "MTR",
    "cat": "tech",
    "title": "Diagnostiquer les pertes de paquets mieux que ping et traceroute avec mtr"
  },
  {
    "num": "186",
    "kw": "IPERF3",
    "cat": "tech",
    "title": "Mesurer le vrai débit entre deux serveurs ou sur votre Wi-Fi avec iperf3"
  },
  {
    "num": "187",
    "kw": "MINISIGN",
    "cat": "cyber",
    "title": "Vérifier l'authenticité d'un binaire téléchargé simplement avec Minisign"
  },
  {
    "num": "188",
    "kw": "OPENSSL",
    "cat": "cyber",
    "title": "Les 3 commandes OpenSSL pour inspecter un certificat SSL et tester TLS"
  },
  {
    "num": "189",
    "kw": "SSHAUDIT",
    "cat": "cyber",
    "title": "Auditer les algorithmes faibles de votre serveur SSH avec ssh-audit"
  },
  {
    "num": "190",
    "kw": "TESTSSL",
    "cat": "cyber",
    "title": "Auditer la configuration HTTPS/TLS complète d'un serveur avec testssl.sh"
  },
  {
    "num": "191",
    "kw": "KALI",
    "cat": "cyber",
    "title": "Kali Linux : bien démarrer sans casser ton PC"
  },
  {
    "num": "192",
    "kw": "NETEXEC",
    "cat": "cyber",
    "title": "NetExec : auditer Active Directory en ligne de commande"
  },
  {
    "num": "193",
    "kw": "BLOODHOUND",
    "cat": "cyber",
    "title": "BloodHound : visualiser les chemins d'attaque AD"
  },
  {
    "num": "194",
    "kw": "RESPONDER",
    "cat": "cyber",
    "title": "Responder : pourquoi désactiver LLMNR et NBT-NS"
  },
  {
    "num": "195",
    "kw": "IMPACKET",
    "cat": "cyber",
    "title": "Impacket : la boîte à outils Python des protocoles Windows"
  },
  {
    "num": "196",
    "kw": "KERBEROS",
    "cat": "cyber",
    "title": "Kerberos expliqué simplement en 30 secondes"
  },
  {
    "num": "197",
    "kw": "MIMIKATZ",
    "cat": "cyber",
    "title": "Comment bloquer l'extraction de secrets façon Mimikatz"
  },
  {
    "num": "198",
    "kw": "ZAP",
    "cat": "cyber",
    "title": "OWASP ZAP : scanner tes applis web en CI/CD"
  },
  {
    "num": "199",
    "kw": "BURP",
    "cat": "cyber",
    "title": "Burp Suite : intercepter et modifier chaque requête HTTP"
  },
  {
    "num": "200",
    "kw": "CAIDO",
    "cat": "cyber",
    "title": "Caido : l'alternative moderne et légère à Burp Suite"
  },
  {
    "num": "201",
    "kw": "FEROXBUSTER",
    "cat": "cyber",
    "title": "Feroxbuster : fuzzing web récursif en Rust"
  },
  {
    "num": "202",
    "kw": "DALFOX",
    "cat": "cyber",
    "title": "Dalfox : détecter et vérifier les failles XSS"
  },
  {
    "num": "203",
    "kw": "SECLISTS",
    "cat": "cyber",
    "title": "SecLists : les meilleures wordlists pour tester tes applis"
  },
  {
    "num": "204",
    "kw": "JOHN",
    "cat": "cyber",
    "title": "John the Ripper : auditer la robustesse des mots de passe"
  },
  {
    "num": "205",
    "kw": "AIRCRACK",
    "cat": "cyber",
    "title": "Aircrack-ng : comprendre l'audit des réseaux Wi-Fi"
  },
  {
    "num": "206",
    "kw": "WIFITE",
    "cat": "cyber",
    "title": "Wifite2 : auditer ses points d'accès Wi-Fi en labo"
  },
  {
    "num": "207",
    "kw": "BETTERCAP",
    "cat": "cyber",
    "title": "Bettercap : le couteau suisse réseau, Wi-Fi et Bluetooth"
  },
  {
    "num": "208",
    "kw": "KISMET",
    "cat": "cyber",
    "title": "Kismet : détecter les réseaux cachés et appareils RF"
  },
  {
    "num": "209",
    "kw": "ZEEK",
    "cat": "cyber",
    "title": "Zeek : transformer ton trafic réseau en logs exploitables"
  },
  {
    "num": "210",
    "kw": "MISP",
    "cat": "cyber",
    "title": "MISP : partager et corréler les indicateurs d'attaque"
  },
  {
    "num": "211",
    "kw": "THEHIVE",
    "cat": "cyber",
    "title": "TheHive : orchestrer ta réponse à incident cyber"
  },
  {
    "num": "212",
    "kw": "VELOCIRAPTOR",
    "cat": "cyber",
    "title": "Velociraptor : chasser les menaces sur 1000 PC en direct"
  },
  {
    "num": "213",
    "kw": "OSQUERY",
    "cat": "tech",
    "title": "osquery : interroger ton système en pur SQL"
  },
  {
    "num": "214",
    "kw": "FALCO",
    "cat": "cyber",
    "title": "Falco : détecter les intrusions dans tes conteneurs via eBPF"
  },
  {
    "num": "215",
    "kw": "CILIUM",
    "cat": "tech",
    "title": "Cilium : réseau et sécurité Kubernetes propulsés par eBPF"
  },
  {
    "num": "216",
    "kw": "KUBESCAPE",
    "cat": "cyber",
    "title": "Kubescape : auditer la sécurité de ton cluster Kubernetes"
  },
  {
    "num": "217",
    "kw": "CHECKOV",
    "cat": "cyber",
    "title": "Checkov : détecter les erreurs de sécu dans Terraform"
  },
  {
    "num": "218",
    "kw": "TRUFFLEHOG",
    "cat": "cyber",
    "title": "TruffleHog : traquer les secrets oubliés et les vérifier"
  },
  {
    "num": "219",
    "kw": "SOPS",
    "cat": "tech",
    "title": "SOPS : versionner ses secrets chiffrés proprement dans Git"
  },
  {
    "num": "220",
    "kw": "INFISICAL",
    "cat": "tech",
    "title": "Infisical : gérer tes secrets d'équipe en open source"
  },
  {
    "num": "221",
    "kw": "KEYCLOAK",
    "cat": "tech",
    "title": "Keycloak : ajouter le SSO et la 2FA à toutes tes applis"
  },
  {
    "num": "222",
    "kw": "OPNSENSE",
    "cat": "tech",
    "title": "OPNsense : transformer un mini-PC en pare-feu pro"
  },
  {
    "num": "223",
    "kw": "PIHOLE",
    "cat": "tech",
    "title": "Pi-hole : bloquer pubs et trackers sur tout ton réseau"
  },
  {
    "num": "224",
    "kw": "UNBOUND",
    "cat": "tech",
    "title": "Unbound : ton propre résolveur DNS sans tiers"
  },
  {
    "num": "225",
    "kw": "DNSSEC",
    "cat": "cyber",
    "title": "DNSSEC : empêcher la falsification de tes réponses DNS"
  },
  {
    "num": "226",
    "kw": "DMARC",
    "cat": "cyber",
    "title": "SPF, DKIM et DMARC : bloquer l'usurpation de ton domaine"
  },
  {
    "num": "227",
    "kw": "WEBAUTHN",
    "cat": "cyber",
    "title": "WebAuthn : comment fonctionnent vraiment les passkeys"
  },
  {
    "num": "228",
    "kw": "ZEROTRUST",
    "cat": "cyber",
    "title": "Zero Trust : 3 règles concrètes sans jargon marketing"
  },
  {
    "num": "229",
    "kw": "SBOM",
    "cat": "cyber",
    "title": "SBOM : la liste d'ingrédients de ton logiciel"
  },
  {
    "num": "230",
    "kw": "HARDENING",
    "cat": "cyber",
    "title": "Hardening Linux : les 5 réflexes essentiels sur un VPS"
  }
];

const kwGrid = document.getElementById("kw-grid");
const kwSearch = document.getElementById("kw-search");
const kwCount = document.getElementById("kw-count");
let activeKwCat = "all";

function renderKeywords() {
  const q = kwSearch.value.trim().toLowerCase();
  const list = KEYWORDS.filter((item) => {
    if (activeKwCat !== "all" && item.cat !== activeKwCat) return false;
    if (!q) return true;
    return `${item.kw} ${item.title} ${item.num}`.toLowerCase().includes(q);
  });
  kwCount.textContent = `${list.length} guide${list.length === 1 ? "" : "s"}`;
  kwGrid.innerHTML = list
    .map(
      (item) => `
      <a class="kw-card" href="https://lucys4nti.github.io/LucyS4nti-Guides/#${item.kw}" target="_blank" rel="noopener">
        <div class="kw-card-top">
          <span class="kw-badge">#${item.kw}</span>
          <span class="kw-num">Guide ${item.num} ↗</span>
        </div>
        <div class="kw-title">${item.title}</div>
      </a>
    `,
    )
    .join("");
}

document.querySelectorAll("#kw-filters .filter-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("#kw-filters .filter-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeKwCat = btn.dataset.kwcat;
    renderKeywords();
  });
});

kwSearch.addEventListener("input", renderKeywords);
renderKeywords();
