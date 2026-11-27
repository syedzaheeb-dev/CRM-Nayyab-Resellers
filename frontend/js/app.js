function renderNicheNavItems(niches, activePage) {
    return niches.map(niche => `
        <a class="niche-nav-item
            ${activePage === "niche-" + niche.id ? "active" : ""}"
            href="niche-detail.html?id=${niche.id}">
            <span class="niche-name">
                <span style="color:var(--mint)">◈</span>
                ${escapeHTML(niche.name)}
            </span>
            <span class="niche-count">${niche.lead_count || 0}</span>
        </a>
    `).join("");
}

async function refreshNicheNavigation(activePage = "") {
    const navigation = document.querySelector(".niche-nav-list");
    if (!navigation) return;

    try {
        const niches = await API.get("/niches/");
        navigation.innerHTML = renderNicheNavItems(niches, activePage);
    } catch (error) {
        showToast(`Could not refresh niche navigation: ${error.message}`, "error");
    }
}

async function renderAppShell(activePage = "") {
    const shell = document.querySelector("#app-shell");

    if (!shell) return;

    let niches = [];

    try {
        niches = await API.get("/niches/");
    } catch (error) {
        showToast(`Could not load navigation niches: ${error.message}`, "error");
    }

    shell.innerHTML = `
        <div class="layout">
            <aside class="sidebar" id="sidebar">
                <div class="brand">
                    <div class="brand-icon">N</div>
                    <div>
                        <div class="brand-name">NicheCRM</div>
                        <div class="brand-sub">Lead Intelligence</div>
                    </div>
                </div>

                <div class="nav-label">Workspace</div>

                <a href="index.html"
                   class="nav-link ${activePage === "dashboard" ? "active" : ""}">
                    <span class="nav-icon">◫</span>
                    Dashboard
                </a>

                <a href="niches.html"
                   class="nav-link ${activePage === "niches" ? "active" : ""}">
                    <span class="nav-icon">▦</span>
                    All Niches
                </a>

                <a href="leads.html"
                   class="nav-link ${activePage === "leads" ? "active" : ""}">
                    <span class="nav-icon">♧</span>
                    All Leads
                </a>

                <div class="nav-label">My Niches</div>

                <div class="niche-nav-list">
                    ${renderNicheNavItems(niches, activePage)}
                </div>

                <div class="nav-label">Management</div>

                <a href="leads.html?status=Follow-up"
                   class="nav-link">
                    <span class="nav-icon">◷</span>
                    Follow-ups
                </a>

                <div class="sidebar-bottom">
                    <p>Local Lead Workspace</p>
                    <p style="margin-top:5px;color:var(--mint)">
                        NicheCRM v1.0
                    </p>
                </div>
            </aside>

            <main class="main">
                <div id="page-content"></div>
            </main>
        </div>
    `;

}

document.addEventListener("click", event => {
    const button = event.target.closest(".mobile-menu-btn");

    if (button) {
        document.querySelector("#sidebar")?.classList.toggle("open");
    }
});