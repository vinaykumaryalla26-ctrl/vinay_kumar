import { initShared, loadPersona, startTypingEffect, showToast, personaData } from './shared.js';

/* ==========================================================================
   PORTFOLIO CONTENT SWITCHER (Safe for Multi-page)
   ========================================================================== */
function switchPersona(personaKey) {
    const data = personaData[personaKey];
    if (!data) return;

    // 1. Update Hero (if on Home page)
    const taglineEl = document.getElementById("heroTagline");
    if (taglineEl) taglineEl.textContent = data.tagline;

    const objectiveEl = document.getElementById("heroObjective");
    if (objectiveEl) objectiveEl.textContent = data.objective;
    
    const roleEl = document.getElementById("dynamicRole");
    if (roleEl) {
        startTypingEffect(roleEl, data.role);
    }
    
    const mainBtn = document.getElementById("downloadResumeBtn");
    if (mainBtn) {
        mainBtn.onclick = () => {
            const link = document.createElement("a");
            link.href = data.resumeUrl;
            link.download = data.resumeUrl.substring(data.resumeUrl.lastIndexOf('/') + 1);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        };
    }

    // 2. Highlight relevant skills (if on Skills page)
    const skillCards = document.querySelectorAll(".skill-card");
    skillCards.forEach(card => {
        const skillNameEl = card.querySelector(".skill-name");
        if (skillNameEl) {
            const skillName = skillNameEl.textContent;
            const matches = data.skills.some(s => skillName.toLowerCase().includes(s.toLowerCase()));
            card.classList.toggle("highlight", matches);
        }
    });

    // 3. Update Project Details (if on Projects page)
    const p1Subtitle = document.getElementById("project1Subtitle");
    if (p1Subtitle) p1Subtitle.textContent = data.project1.subtitle;

    const p1Desc = document.getElementById("project1Desc");
    if (p1Desc) p1Desc.textContent = data.project1.desc;

    const p1HighlightsContainer = document.getElementById("project1Highlights");
    if (p1HighlightsContainer) {
        p1HighlightsContainer.innerHTML = "";
        data.project1.highlights.forEach(hl => {
            const li = document.createElement("li");
            li.textContent = hl;
            p1HighlightsContainer.appendChild(li);
        });
    }

    const p2Subtitle = document.getElementById("project2Subtitle");
    if (p2Subtitle) p2Subtitle.textContent = data.project2.subtitle;

    const p2Desc = document.getElementById("project2Desc");
    if (p2Desc) p2Desc.textContent = data.project2.desc;

    const p2HighlightsContainer = document.getElementById("project2Highlights");
    if (p2HighlightsContainer) {
        p2HighlightsContainer.innerHTML = "";
        data.project2.highlights.forEach(hl => {
            const li = document.createElement("li");
            li.textContent = hl;
            p2HighlightsContainer.appendChild(li);
        });
    }

    const p3Subtitle = document.getElementById("project3Subtitle");
    if (p3Subtitle) p3Subtitle.textContent = data.project3.subtitle;

    const p3Desc = document.getElementById("project3Desc");
    if (p3Desc) p3Desc.textContent = data.project3.desc;

    const p3HighlightsContainer = document.getElementById("project3Highlights");
    if (p3HighlightsContainer) {
        p3HighlightsContainer.innerHTML = "";
        data.project3.highlights.forEach(hl => {
            const li = document.createElement("li");
            li.textContent = hl;
            p3HighlightsContainer.appendChild(li);
        });
    }

    // 4. Update Internship details (if on Experience page)
    const expRole = document.getElementById("expRole");
    if (expRole) expRole.textContent = data.internship.role;

    const expHighlightsContainer = document.getElementById("expHighlights");
    if (expHighlightsContainer) {
        expHighlightsContainer.innerHTML = "";
        data.internship.highlights.forEach(hl => {
            const li = document.createElement("li");
            li.textContent = hl;
            expHighlightsContainer.appendChild(li);
        });
    }
}

// Hook into persona change events triggered by shared.js persona bar clicks
window.onPersonaChange = (newPersona) => {
    switchPersona(newPersona);
};

/* ==========================================================================
   MODAL DATA MATRICES
   ========================================================================== */
const projectModalData = {
    edugpt: {
        title: "EduGPT RAG Architecture Spec",
        content: `
            <div>
                <h4 class="modal-section-title">Vector Search & RAG Pipeline</h4>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                    EduGPT integrates a multi-stage Retrieval-Augmented Generation context parsing model to feed accurate educational chunks into LLM completion tokens.
                </p>
                <div class="modal-grid-specs" style="margin-bottom: 1.5rem;">
                    <div class="spec-item">
                        <div class="spec-label">Chunk Size / Overlap</div>
                        <div class="spec-val">512 Tokens / 64 Overlap</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Vector Dimension</div>
                        <div class="spec-val">1536 (OpenAI text-embedding-3-small)</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Average Search Latency</div>
                        <div class="spec-val">&lt; 15ms (LlamaIndex Cosine)</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">System Temperature</div>
                        <div class="spec-val">0.3 (Low temperature for accuracy)</div>
                    </div>
                </div>
                <h4 class="modal-section-title">Adaptive Quiz Algorithm</h4>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                    Calculates quiz difficulty modifiers in real-time based on recursive scoring averages and response latencies.
                </p>
                <pre class="modal-code-block">
def get_next_question_difficulty(current_score: float, time_taken: float, target_time: float) -> str:
    # Speed modifier scales score based on responsiveness
    speed_factor = min(1.2, max(0.8, target_time / max(time_taken, 0.1)))
    weighted_score = current_score * speed_factor
    
    if weighted_score > 0.85:
        return "HARD"
    elif weighted_score > 0.50:
        return "MEDIUM"
    return "EASY"</pre>
            </div>
        `
    },
    caseflow: {
        title: "CaseFlow AI Architecture Spec",
        content: `
            <div>
                <h4 class="modal-section-title">Weighted Agent Routing Algorithm</h4>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                    The core ServiceNow Scoped App features a weighted matching matrix. It aggregates incident demands and agent configurations to find the optimal agent.
                </p>
                <div class="modal-grid-specs" style="margin-bottom: 1.5rem;">
                    <div class="spec-item">
                        <div class="spec-label">Skill Match Weight</div>
                        <div class="spec-val">40%</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Workload Cap Weight</div>
                        <div class="spec-val">30%</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Availability Status</div>
                        <div class="spec-val">20%</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Certifications check</div>
                        <div class="spec-val">10%</div>
                    </div>
                </div>
                <h4 class="modal-section-title">Script Include: AgentMatchingUtil</h4>
                <pre class="modal-code-block">
/*
 * Custom Scoped App: x_1939544_casefl_0
 * Script Include: AgentMatchingUtil [Accessible from all application scopes]
 */
var AgentMatchingUtil = Class.create();
AgentMatchingUtil.prototype = {
    initialize: function() {},

    getOptimalAgent: function(skillId, workloadCap) {
        var agentGr = new GlideRecord('x_1939544_casefl_0_agents');
        agentGr.addQuery('active', true);
        agentGr.addQuery('available', true);
        agentGr.query();
        
        var bestAgent = null;
        var highestScore = -1;
        
        while (agentGr.next()) {
            var skillScore = this._checkSkill(agentGr.sys_id, skillId) ? 100 : 0;
            var loadScore = ((workloadCap - agentGr.active_cases) / workloadCap) * 100;
            var certScore = agentGr.has_cad_certification ? 100 : 0;
            
            // Weighted Matrix Formula
            var total = (skillScore * 0.4) + (loadScore * 0.3) + (certScore * 0.1) + 20; // +20 automatic availability
            
            if (total > highestScore) {
                highestScore = total;
                bestAgent = agentGr.getValue('sys_id');
            }
        }
        return bestAgent;
    },

    _checkSkill: function(agentId, skillId) {
        var m2m = new GlideRecord('x_1939544_casefl_0_m2m_agent_skill');
        m2m.addQuery('agent', agentId);
        m2m.addQuery('skill', skillId);
        m2m.query();
        return m2m.hasNext();
    },

    type: 'AgentMatchingUtil'
};</pre>
            </div>
            <div>
                <h4 class="modal-section-title">Security & ACL Access Rules</h4>
                <p style="color: var(--text-secondary);">
                    Access control limits routing configuration table modifications to ServiceNow administrators and supervisor scopes. Client-side route protections prevent cross-scope scripting on the REST proxies.
                </p>
            </div>
        `
    },
    inventory: {
        title: "Medical Inventory Schema & Automated Triggers",
        content: `
            <div>
                <h4 class="modal-section-title">Database Normalization (3NF) Details</h4>
                <p style="color: var(--text-secondary); margin-bottom: 1rem;">
                    The SQL database structure complies with the Third Normal Form (3NF) to secure relational data integrity and prevent redundant entries.
                </p>
                <div class="modal-grid-specs" style="margin-bottom: 1.5rem;">
                    <div class="spec-item">
                        <div class="spec-label">Primary Key Indexes</div>
                        <div class="spec-val">Item_ID, Supplier_ID</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Alert Trigger Threshold</div>
                        <div class="spec-val">&lt;= 10 units</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Expiry Alert Time</div>
                        <div class="spec-val">&lt; 30 Days</div>
                    </div>
                    <div class="spec-item">
                        <div class="spec-label">Query Search Speed</div>
                        <div class="spec-val">&lt; 5ms (Indexed)</div>
                    </div>
                </div>
                <h4 class="modal-section-title">Schema & Trigger Definitions (Oracle / MySQL)</h4>
                <pre class="modal-code-block">
-- Normalization structure (3NF Tables)
CREATE TABLE Suppliers (
    Supplier_ID INT PRIMARY KEY AUTO_INCREMENT,
    Supplier_Name VARCHAR(150) NOT NULL,
    Contact_Email VARCHAR(100),
    Phone VARCHAR(20)
);
 
CREATE TABLE MedicalInventory (
    Item_ID INT PRIMARY KEY AUTO_INCREMENT,
    Item_Name VARCHAR(100) NOT NULL,
    Quantity INT DEFAULT 0,
    Expiry_Date DATE,
    Supplier_ID INT,
    FOREIGN KEY (Supplier_ID) REFERENCES Suppliers(Supplier_ID)
);
 
-- Trigger definition for low stock warnings
DELIMITER $$
CREATE TRIGGER TR_CheckStockLevels
BEFORE UPDATE ON MedicalInventory
FOR EACH ROW
BEGIN
    IF NEW.Quantity <= 10 THEN
        -- Insert an alert record into the notification ledger
        INSERT INTO InventoryAlerts (Item_ID, Alert_Type, Alert_Timestamp) 
        VALUES (NEW.Item_ID, 'LOW_STOCK', NOW());
    END IF;
    
    IF NEW.Expiry_Date <= DATE_ADD(CURDATE(), INTERVAL 30 DAY) THEN
        INSERT INTO InventoryAlerts (Item_ID, Alert_Type, Alert_Timestamp) 
        VALUES (NEW.Item_ID, 'NEAR_EXPIRY', NOW());
    END IF;
END$$
DELIMITER ;</pre>
            </div>
            <div>
                <h4 class="modal-section-title">Python Validation Script Hook</h4>
                <p style="color: var(--text-secondary);">
                    A backend Python automation script validates integrity, runs scheduled database queries to verify stock alerts, and forwards notification items directly to testing logs.
                </p>
            </div>
        `
    }
};

/* ==========================================================================
   INITIALIZATION & EVENT LISTENERS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    // Initialize shared header, footer, persona listeners, active nav state
    initShared();

    // Set initial persona
    const initialPersona = loadPersona();
    switchPersona(initialPersona);

    // 1. Skills Section Tab Filters (if on Skills page)
    const tabBtns = document.querySelectorAll(".skills-tab-btn");
    tabBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            tabBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const tabFilter = btn.getAttribute("data-tab");
            const skillCards = document.querySelectorAll(".skill-card");
            
            skillCards.forEach(card => {
                const category = card.getAttribute("data-category");
                if (tabFilter === "all" || category === tabFilter) {
                    card.style.display = "flex";
                } else {
                    card.style.display = "none";
                }
            });
        });
    });

    // 2. Project Modals Logic (if on Projects page)
    const projectModal = document.getElementById("projectModal");
    const modalTitle = document.getElementById("modalTitle");
    const modalBody = document.getElementById("modalBody");
    const modalCloseBtn = document.getElementById("modalCloseBtn");
    const modalTriggers = document.querySelectorAll(".btn-modal-trigger");

    if (projectModal && modalTitle && modalBody && modalCloseBtn) {
        modalTriggers.forEach(trigger => {
            trigger.addEventListener("click", () => {
                const projectKey = trigger.getAttribute("data-project");
                const details = projectModalData[projectKey];
                if (details) {
                    modalTitle.textContent = details.title;
                    modalBody.innerHTML = details.content;
                    projectModal.classList.add("show");
                    document.body.style.overflow = "hidden"; // Disable background scrolling
                }
            });
        });

        const closeModal = () => {
            projectModal.classList.remove("show");
            document.body.style.overflow = ""; // Enable scrolling
        };

        modalCloseBtn.addEventListener("click", closeModal);
        projectModal.addEventListener("click", (e) => {
            if (e.target === projectModal) {
                closeModal();
            }
        });
    }

    // 3. Contact Form Handling (if on Contact page)
    const contactForm = document.getElementById("contactForm");
    if (contactForm) {
        contactForm.addEventListener("submit", (e) => {
            e.preventDefault();
            
            // Fetch values
            const name = document.getElementById("formName").value;
            const email = document.getElementById("formEmail").value;
            const subject = document.getElementById("formSubject").value;
            const message = document.getElementById("formMessage").value;
            
            console.log("Contact form submitted:", { name, email, subject, message });
            
            // Show simulated Toast Success Alert
            showToast("Thanks! Your message has been sent successfully.");
            contactForm.reset();
        });
    }
});
