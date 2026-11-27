async function initNicheDetail() {
    const nicheId = getQueryParam("id");

    if (!nicheId) {
        window.location.href = "niches.html";
        return;
    }

    await renderAppShell(`niche-${nicheId}`);

    const content = document.querySelector("#page-content");

    content.innerHTML = `
        <div class="topbar">
            <div class="page-heading">
                <h1>Niche Details</h1>
                <p>Filtered lead workspace</p>
            </div>

            <div class="top-actions">
                <button class="btn mobile-menu-btn">☰</button>
                <a href="niches.html" class="btn">← Niches</a>
                <a href="leads.html?niche_id=${nicheId}&add=1" class="btn btn-primary">
                    + Add Lead
                </a>
            </div>
        </div>

        <div id="niche-info"></div>

        <div class="stats-grid" id="niche-detail-stats"></div>

        <div class="panel">
            <div class="panel-header">
                <div>
                    <div class="panel-title">Niche Leads</div>
                    <div class="panel-subtitle">All records belonging to this niche</div>
                </div>
                <a href="leads.html?niche_id=${nicheId}&add=1" class="btn btn-primary">
                    + Add Lead
                </a>
            </div>

            <div class="toolbar">
                <div class="search-box">
                    <span>⌕</span>
                    <input id="detail-search" placeholder="Search niche leads...">
                </div>

                <select class="filter-select" id="detail-status">
                    <option value="">All Statuses</option>
                    <option>New</option>
                    <option>Qualified</option>
                    <option>Contacted</option>
                    <option>Follow-up</option>
                    <option>Interested</option>
                    <option>Converted</option>
                    <option>Rejected</option>
                </select>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Business</th>
                            <th>Location</th>
                            <th>Contact</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Added</th>
                        </tr>
                    </thead>
                    <tbody id="detail-table"></tbody>
                </table>
            </div>

            <div class="pagination">
                <div class="pagination-info" id="detail-pagination-info"></div>
                <div class="pagination-buttons">
                    <button class="btn btn-sm" id="detail-prev">← Prev</button>
                    <button class="btn btn-sm" id="detail-next">Next →</button>
                </div>
            </div>
        </div>
    `;

    const table = document.querySelector("#detail-table");

    let niche = null;
    let page = 1;
    const limit = 50;
    let total = 0;
    let leadRequestId = 0;

    async function fetchAllNicheLeads() {
        const leads = [];
        let currentPage = 1;
        let totalRecords = Infinity;

        while (leads.length < totalRecords) {
            const result = await API.get(
                `/leads/?niche_id=${encodeURIComponent(nicheId)}&page=${currentPage}&limit=200`
            );
            leads.push(...result.results);
            totalRecords = result.total;

            if (!result.results.length) break;
            currentPage++;
        }

        return leads;
    }

    async function loadNiche() {
        const [nicheData, nicheLeads] = await Promise.all([
            API.get(`/niches/${nicheId}`),
            fetchAllNicheLeads()
        ]);
        niche = nicheData;

        document.querySelector("#niche-info").innerHTML = `
            <div class="niche-detail-header">
                <div class="niche-detail-info">
                    <div class="niche-detail-icon">◈</div>
                    <div>
                        <h1>${escapeHTML(niche.name)}</h1>
                        <p>${escapeHTML(niche.description || "No description")}</p>
                    </div>
                </div>
            </div>
        `;

        const statusCounts = {};

        nicheLeads.forEach(lead => {
            statusCounts[lead.status] = (statusCounts[lead.status] || 0) + 1;
        });

        document.querySelector("#niche-detail-stats").innerHTML = `
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Total Leads</span>
                    <span class="stat-icon">♧</span>
                </div>
                <div class="stat-value">${nicheLeads.length}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">New</span>
                    <span class="stat-icon">＋</span>
                </div>
                <div class="stat-value">${statusCounts.New || 0}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Contacted</span>
                    <span class="stat-icon">↗</span>
                </div>
                <div class="stat-value">${statusCounts.Contacted || 0}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Interested</span>
                    <span class="stat-icon">✓</span>
                </div>
                <div class="stat-value">${statusCounts.Interested || 0}</div>
            </div>
        `;

        const icp = niche.icp_criteria;

        if (icp) {
            document.querySelector("#niche-info").insertAdjacentHTML(
                "beforeend",
                `
                <div class="panel">
                    <div class="panel-title">ICP Criteria</div>
                    <div style="color:var(--text-soft);font-size:13px;
                        line-height:1.7;margin-top:12px;white-space:pre-wrap">
                        ${escapeHTML(icp)}
                    </div>
                </div>
                `
            );
        }
    }

    async function loadLeads() {
        const requestId = ++leadRequestId;
        const params = new URLSearchParams();

        params.set("niche_id", nicheId);
        params.set("page", page);
        params.set("limit", limit);

        const search = document.querySelector("#detail-search").value.trim();
        const status = document.querySelector("#detail-status").value;

        if (search) params.set("search", search);
        if (status) params.set("status", status);

        try {
            const result = await API.get(`/leads/?${params.toString()}`);
            if (requestId !== leadRequestId) return;

            total = result.total;

            table.innerHTML = result.results.length
                ? result.results.map(lead => `
                <tr>
                    <td>
                        <div class="business-cell">
                            ${escapeHTML(lead.business_name)}
                        </div>
                        <div class="business-sub">
                            ${escapeHTML(lead.business_type || "")}
                        </div>
                    </td>

                    <td>
                        ${escapeHTML(
                [lead.city, lead.state, lead.country]
                    .filter(Boolean).join(", ") || "—"
            )}
                    </td>

                    <td>${escapeHTML(
                lead.contact_person || lead.email || lead.phone || "—"
            )}</td>

                    <td>${statusBadge(lead.status)}</td>

                    <td>
                        <span class="${priorityClass(lead.priority)}">
                            ${escapeHTML(lead.priority || "Medium")}
                        </span>
                    </td>

                    <td>${formatDate(lead.created_at)}</td>
                </tr>
                `).join("")
                : `
                <tr>
                    <td colspan="6">
                        <div class="empty-state">
                            <h3>No leads in this niche</h3>
                            <p>Add a lead to start building this niche.</p>
                        </div>
                    </td>
                </tr>
                `;

            document.querySelector("#detail-pagination-info").textContent =
                `Page ${page} · ${total} records`;

            document.querySelector("#detail-prev").disabled = page <= 1;

            document.querySelector("#detail-next").disabled =
                page * limit >= total;
        } catch (error) {
            if (requestId !== leadRequestId) return;
            table.innerHTML = `<tr><td colspan="6"><div class="empty-state">
                <h3>Unable to load niche leads</h3>
                <p>${escapeHTML(error.message)}</p>
            </div></td></tr>`;
            document.querySelector("#detail-pagination-info").textContent = "";
            document.querySelector("#detail-prev").disabled = true;
            document.querySelector("#detail-next").disabled = true;
            showToast(error.message, "error");
        }
    }

    document.querySelector("#detail-search").addEventListener("input", () => {
        page = 1;
        loadLeads();
    });

    document.querySelector("#detail-status").addEventListener("change", () => {
        page = 1;
        loadLeads();
    });

    document.querySelector("#detail-prev").onclick = () => {
        if (page > 1) {
            page--;
            loadLeads();
        }
    };

    document.querySelector("#detail-next").onclick = () => {
        if (page * limit < total) {
            page++;
            loadLeads();
        }
    };

    try {
        await loadNiche();
        await loadLeads();
    } catch (error) {
        document.querySelector("#niche-info").innerHTML = `
            <div class="panel empty-state">
                <h3>Unable to load niche</h3>
                <p>${escapeHTML(error.message)}</p>
            </div>
        `;
        showToast(error.message, "error");
    }
}

initNicheDetail();