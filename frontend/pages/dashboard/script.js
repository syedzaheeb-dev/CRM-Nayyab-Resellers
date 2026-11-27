async function initDashboard() {
    await renderAppShell("dashboard");

    const content = document.querySelector("#page-content");

    content.innerHTML = `
        <div class="topbar">
            <div class="page-heading">
                <h1>Dashboard</h1>
                <p>Your lead acquisition overview</p>
            </div>

            <div class="top-actions">
                <button class="btn mobile-menu-btn">☰</button>
                <a href="niches.html" class="btn">+ Niche</a>
                <a href="leads.html?add=1" class="btn btn-primary">+ Add Lead</a>
            </div>
        </div>

        <div id="dashboard-stats" class="stats-grid">
            <div class="loading">Loading dashboard...</div>
        </div>

        <div class="grid" style="display:grid;grid-template-columns:1.5fr 1fr;gap:20px">
            <div class="panel">
                <div class="panel-header">
                    <div>
                        <div class="panel-title">Niche Distribution</div>
                        <div class="panel-subtitle">Leads per niche</div>
                    </div>
                </div>
                <div id="niche-chart" class="chart-bar-list"></div>
            </div>

            <div class="panel">
                <div class="panel-header">
                    <div>
                        <div class="panel-title">Lead Pipeline</div>
                        <div class="panel-subtitle">Current lead statuses</div>
                    </div>
                </div>
                <div id="status-chart" class="status-list"></div>
            </div>
        </div>

        <div class="panel">
            <div class="panel-header">
                <div>
                    <div class="panel-title">Recently Added Leads</div>
                    <div class="panel-subtitle">Latest records in your CRM</div>
                </div>
                <a href="leads.html" class="btn btn-sm">View All</a>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Business</th>
                            <th>Niche</th>
                            <th>Location</th>
                            <th>Status</th>
                            <th>Added</th>
                        </tr>
                    </thead>
                    <tbody id="recent-leads"></tbody>
                </table>
            </div>
        </div>
    `;

    const statsElement = document.querySelector("#dashboard-stats");
    const nicheChart = document.querySelector("#niche-chart");
    const statusChart = document.querySelector("#status-chart");
    const recentLeads = document.querySelector("#recent-leads");

    try {
        const stats = await API.get("/dashboard/stats");
        const leadsData = await API.get("/leads/?page=1&limit=8");
        const niches = await API.get("/niches/");

        statsElement.innerHTML = `
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Total Niches</span>
                    <span class="stat-icon">▦</span>
                </div>
                <div class="stat-value">${stats.total_niches}</div>
                <div class="stat-foot">Active categories</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Total Leads</span>
                    <span class="stat-icon">♧</span>
                </div>
                <div class="stat-value">${stats.total_leads}</div>
                <div class="stat-foot">All records</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Qualified</span>
                    <span class="stat-icon">✓</span>
                </div>
                <div class="stat-value">${stats.status_counts["Qualified"] || 0}</div>
                <div class="stat-foot">Potential buyers</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Interested</span>
                    <span class="stat-icon">↗</span>
                </div>
                <div class="stat-value">${stats.status_counts["Interested"] || 0}</div>
                <div class="stat-foot">Interest recorded</div>
            </div>
        `;

        const maxCount = Math.max(
            1,
            ...stats.niche_stats.map(item => item.lead_count)
        );

        nicheChart.innerHTML = stats.niche_stats.length
            ? stats.niche_stats.map(item => `
                <div class="chart-row">
                    <div class="chart-row-top">
                        <span>${escapeHTML(item.name)}</span>
                        <span>${item.lead_count}</span>
                    </div>
                    <div class="chart-track">
                        <div class="chart-fill"
                            style="width:${(item.lead_count / maxCount) * 100}%">
                        </div>
                    </div>
                </div>
            `).join("")
            : `<div class="empty-state">No niches created yet.</div>`;

        const statuses = Object.entries(stats.status_counts);

        statusChart.innerHTML = statuses.map(([name, count]) => `
            <div class="status-item">
                <span>${statusBadge(name)}</span>
                <span>${count}</span>
            </div>
        `).join("");

        const nicheMap = new Map(
            niches.map(niche => [niche.id, niche.name])
        );

        recentLeads.innerHTML = leadsData.results.length
            ? leadsData.results.map(lead => `
                <tr>
                    <td>
                        <div class="business-cell">
                            ${escapeHTML(lead.business_name)}
                        </div>
                        <div class="business-sub">
                            ${escapeHTML(lead.business_type || "")}
                        </div>
                    </td>
                    <td>${escapeHTML(nicheMap.get(lead.niche_id) || "—")}</td>
                    <td>${escapeHTML([lead.city, lead.country].filter(Boolean).join(", ") || "—")}</td>
                    <td>${statusBadge(lead.status)}</td>
                    <td>${formatDate(lead.created_at)}</td>
                </tr>
            `).join("")
            : `<tr><td colspan="5">
                <div class="empty-state">
                    <h3>No leads yet</h3>
                    <p>Add your first business lead.</p>
                    <a href="leads.html?add=1" class="btn btn-primary">Add Lead</a>
                </div>
            </td></tr>`;

    } catch (error) {
        statsElement.innerHTML = `
            <div class="panel">
                <div class="empty-state">
                    <h3>Unable to load dashboard</h3>
                    <p>${escapeHTML(error.message)}</p>
                </div>
            </div>
        `;
    }
}

initDashboard();    