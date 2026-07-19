/* ==========================================================================
   SHARED.JS — Used across all portfolio pages
   ========================================================================== */

/* ==========================================================================
   PERSONA DATA MATRICES
   ========================================================================== */
export const personaData = {
    general: {
        tagline: "Welcome to my space",
        role: "Software Developer",
        objective: "AI ML undergraduate (CGPA: 8.88) with hands-on experience in ServiceNow ITSM, Java, and SQL. Skilled in workflow automation, REST APIs, and ITIL-based processes. Seeking entry-level SDE, Java, or ServiceNow developer roles.",
        resumeUrl: "./Vinay_Kumar_Resume.pdf",
        skills: ["Scoped Apps", "Core Java", "Python", "Oracle SQL", "DSA", "REST APIs", "Git & GitHub"],
        project1: {
            subtitle: "Intelligent Enterprise Support Portal",
            desc: "Developed an enterprise customer support portal integrating React 19 with a ServiceNow Scoped App backend via secure REST APIs.",
            highlights: [
                "Architected a custom scoped app integrating React 19/Vite frontend with ServiceNow backend via secure REST APIs.",
                "Designed a weighted agent matching engine using a scoring algorithm (Skill 40%, Workload 30%, Availability 20%, Cert 10%) for optimal assignment.",
                "Engineered role-based security controls and protected routes, securing four distinct dashboards (Customer, Agent, Supervisor, Admin) to prevent unauthorized access."
            ]
        },
        project2: {
            subtitle: "SQL Stock & Trigger Alerts System",
            desc: "Designed database structures for managing stocks, supplier details, and automated expiration warnings.",
            highlights: [
                "Designed and structured a normalized relational database schema (3NF) to support transactional data integrity.",
                "Implemented automated alert triggers for items nearing expiration or below safety thresholds using optimized SQL queries.",
                "Created secure database user privileges and roles to prevent unauthorized table mutations."
            ]
        },
        project3: {
            subtitle: "Personalized AI Tutor & Study Assistant",
            desc: "Designed and engineered an intelligent tutoring platform using RAG to index and parse textbooks for contextual learning.",
            highlights: [
                "Developed adaptive quiz-generation pipelines matching student comprehension levels dynamically.",
                "Integrated secure vector storage schemas supporting chunked textbook searches with sub-second retrieval times.",
                "Crafted a minimalist, premium chat UI featuring code syntax rendering and persistent session tracking."
            ]
        },
        internship: {
            role: "ServiceNow Trainee / Software Developer Intern",
            highlights: [
                "Completed intensive training on the ServiceNow platform, specializing in custom Scoped Apps, Flow Designer, Service Portals, and ITSM fundamentals.",
                "Configured automated workflows, tables, custom forms, and client-side/server-side platform scripts.",
                "Wrote object-oriented Java solutions for backend scripting assignments and custom Python automation scripts for data cleanup.",
                "Participated in daily standups and utilized Git/GitHub for version control, collaborative code reviews, and updates in an Agile environment."
            ]
        }
    },
    servicenow: {
        tagline: "Certified ServiceNow CAD & CSA",
        role: "ServiceNow Developer",
        objective: "Certified ServiceNow Application Developer (CAD) & System Administrator (CSA) with a strong B.Tech background in AI/ML (CGPA: 8.88/10). Experienced in building robust, custom ServiceNow Scoped Applications, writing custom Script Includes, Client Scripts, Business Rules, Flow Designer configurations, and designing REST API integrations.",
        resumeUrl: "./Vinay_Kumar_ServiceNow_Resume.pdf",
        skills: ["Scoped Apps", "Script Includes", "Flow Designer", "ACLs / Security", "REST APIs", "Git & GitHub", "Postman", "ITIL v4"],
        project1: {
            subtitle: "ITSM Scoped Application Integration",
            desc: "Created a custom ServiceNow Scoped Application ('x_1939544_casefl_0') integrated with a high-fidelity React 19 portal.",
            highlights: [
                "Developed server-side Script Includes ('AgentMatchingUtil' and 'EscalationManager') incorporating custom weighted agent assignment logic and 7 escalation rules.",
                "Configured custom incident routing rules, active task SLA queries ('task_sla'), and automated notification scripts.",
                "Enforced security across the scoped app by writing secure Access Control Lists (ACLs) and role-gated table configurations."
            ]
        },
        project2: {
            subtitle: "Relational Schema Asset Model",
            desc: "Designed and structured an optimized relational asset schema mirroring ServiceNow CMDB/Inventory logic.",
            highlights: [
                "Designed and structured a normalized relational database schema (3NF) to track inventory, suppliers, and stocks.",
                "Wrote database triggers analogous to ServiceNow Business Rules to automate expiration alerts.",
                "Implemented strict data access control privileges (comparable to ServiceNow ACLs) to secure medical data records."
            ]
        },
        project3: {
            subtitle: "Virtual Learning Virtual Agent Engine",
            desc: "Built a Python tutor service mimicking enterprise virtual agent structures and knowledge base APIs.",
            highlights: [
                "Modeled a custom vector semantic search matching core knowledge structures.",
                "Implemented secure REST endpoints optimized for context ingestion and prompt engineering pipelines.",
                "Designed role-based access rules limiting study scope context parameters based on course permissions."
            ]
        },
        internship: {
            role: "ServiceNow Developer Intern",
            highlights: [
                "Completed intensive training on the ServiceNow platform, focusing on custom Scoped Apps, Flow Designer, Service Portals, and Incident Routing.",
                "Built automated workflows, custom forms, UI actions, and custom client-side/server-side platform scripts.",
                "Gained strong exposure to ITIL frameworks, configuring secure user roles, groups, and ticketing lifecycle escalations.",
                "Collaborated with update sets, platform configurations, and ServiceNow Studio."
            ]
        }
    }
};

/* ==========================================================================
   PERSONA PERSISTENCE — localStorage
   ========================================================================== */
export function savePersona(key) {
    localStorage.setItem('portfolio_persona', key);
}

export function loadPersona() {
    return localStorage.getItem('portfolio_persona') || 'general';
}

/* ==========================================================================
   TYPING EFFECT MANAGER
   ========================================================================== */
let typingTimer = null;
export function startTypingEffect(targetElement, text, speed = 80) {
    if (typingTimer) clearInterval(typingTimer);
    targetElement.textContent = "";
    let i = 0;
    targetElement.style.borderRight = "3px solid var(--color-primary)";
    typingTimer = setInterval(() => {
        if (i < text.length) {
            targetElement.textContent += text.charAt(i);
            i++;
        } else {
            clearInterval(typingTimer);
            typingTimer = null;
        }
    }, speed);
}

/* ==========================================================================
   TOAST SYSTEM
   ========================================================================== */
export function showToast(message) {
    const toast = document.getElementById("contactToast");
    const toastMsg = document.getElementById("toastMessage");
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add("show");
    setTimeout(() => toast.classList.remove("show"), 3500);
}

/* ==========================================================================
   SHARED INITIALIZATION — call on DOMContentLoaded on every page
   ========================================================================== */
export function initShared() {
    // 1. Header scroll shadow
    const header = document.getElementById("header");
    if (header) {
        window.addEventListener("scroll", () => {
            header.classList.toggle("scrolled", window.scrollY > 50);
        });
    }

    // 2. Active nav link — highlight by matching pathname
    const navLinks = document.querySelectorAll(".nav-links a");
    const path = window.location.pathname;
    // Normalize: /about.html -> "about", / or /index.html -> "home"
    let currentPage = "home";
    const match = path.match(/\/([^/]+)\.html$/);
    if (match) currentPage = match[1];

    navLinks.forEach(link => {
        link.classList.remove("active");
        const href = link.getAttribute("href");
        // Compare link's page name
        const linkMatch = href && href.match(/([^/]+)\.html$/);
        const linkPage = linkMatch ? linkMatch[1] : "home";
        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });

    // 3. Mobile hamburger menu
    const mobileBtn = document.querySelector(".mobile-menu-btn");
    const navLinksList = document.querySelector(".nav-links");
    if (mobileBtn && navLinksList) {
        mobileBtn.addEventListener("click", () => {
            const isOpen = navLinksList.classList.contains("mobile-open");
            navLinksList.classList.toggle("mobile-open", !isOpen);
        });
        // Close on link click
        navLinks.forEach(link => {
            link.addEventListener("click", () => {
                navLinksList.classList.remove("mobile-open");
            });
        });
    }

    // 4. Persona bar card clicks (present on every page in the bar)
    const personaCards = document.querySelectorAll(".persona-card");
    const savedPersona = loadPersona();

    // Set active state from saved persona
    personaCards.forEach(card => {
        card.classList.toggle("active", card.getAttribute("data-persona") === savedPersona);
        card.addEventListener("click", () => {
            const key = card.getAttribute("data-persona");
            savePersona(key);
            personaCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            showToast(`Content tailored to ${card.querySelector(".persona-name").textContent}!`);
            // Trigger page-specific persona update if defined
            if (typeof window.onPersonaChange === "function") {
                window.onPersonaChange(key);
            }
        });
    });

    // 5. Resume dropdown (only on pages that have it)
    const resumeBtn = document.getElementById("downloadResumeBtn");
    const resumeMenu = document.getElementById("resumeMenu");
    if (resumeBtn && resumeMenu) {
        resumeBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            resumeMenu.classList.toggle("show");
        });
        document.addEventListener("click", () => resumeMenu.classList.remove("show"));
    }
}
