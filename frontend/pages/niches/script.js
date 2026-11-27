async function initNiches() {
    await renderAppShell("niches");

    const content = document.querySelector("#page-content");

    content.innerHTML = `
        <div class="topbar">
            <div class="page-heading">
                <h1>My Niches</h1>
                <p>Organize your lead acquisition by niche</p>
            </div>

            <div class="top-actions">
                <button class="btn mobile-menu-btn">☰</button>
                <button class="btn btn-primary" id="add-niche-btn">+ Create Niche</button>
            </div>
        </div>

        <div class="stats-grid" id="niche-stats"></div>

        <div class="panel">
            <div class="toolbar">
                <div class="search-box">
                    <span>⌕</span>
                    <input id="niche-search" placeholder="Search niches...">
                </div>
            </div>

            <div id="niche-grid" class="niche-grid"></div>
        </div>

        <div class="modal-overlay" id="niche-modal">
            <div class="modal modal-sm">
                <div class="modal-header">
                    <h2 id="niche-modal-title">Create Niche</h2>
                    <button class="icon-btn" id="close-niche-modal">✕</button>
                </div>

                <div class="modal-body">
                    <form id="niche-form">
                        <input type="hidden" id="niche-id">

                        <div class="form-group">
                            <label>Niche Name *</label>
                            <input class="form-control" id="niche-name"
                                required maxlength="150"
                                placeholder="e.g. Fishing & Hunting">
                        </div>

                        <div class="form-group" style="margin-top:15px">
                            <label>Description</label>
                            <textarea class="form-control" id="niche-description"
                                placeholder="What businesses are included?"></textarea>
                        </div>

                        <div class="form-group" style="margin-top:15px">
                            <label>ICP Criteria / Target Profile</label>
                            <textarea class="form-control" id="niche-icp"
                                placeholder="Ideal customer profile, business model, location, size, buyer roles..."></textarea>
                        </div>
                    </form>
                </div>

                <div class="modal-footer">
                    <button class="btn" id="cancel-niche">Cancel</button>
                    <button class="btn btn-primary" id="save-niche"
                        type="submit" form="niche-form">Save Niche</button>
                </div>
            </div>
        </div>
    `;

    const nicheGrid = document.querySelector("#niche-grid");
    const nicheStats = document.querySelector("#niche-stats");
    const modal = document.querySelector("#niche-modal");
    const form = document.querySelector("#niche-form");

    let allNiches = [];

    function openModal(niche = null) {
        form.reset();

        document.querySelector("#niche-id").value = niche?.id || "";
        document.querySelector("#niche-name").value = niche?.name || "";
        document.querySelector("#niche-description").value = niche?.description || "";
        document.querySelector("#niche-icp").value = niche?.icp_criteria || "";

        document.querySelector("#niche-modal-title").textContent =
            niche ? "Edit Niche" : "Create Niche";

        modal.classList.add("show");
    }

    function closeModal() {
        modal.classList.remove("show");
    }

    function renderNiches(list) {
        nicheGrid.innerHTML = list.length
            ? list.map(niche => `
                <div class="niche-card">
                    <div class="niche-card-top">
                        <div class="niche-card-icon">◈</div>
                        <div class="table-actions">
                            <button class="icon-btn edit-niche"
                                data-id="${niche.id}" title="Edit">✎</button>
                            <button class="icon-btn delete-niche"
                                data-id="${niche.id}" title="Delete">⌫</button>
                        </div>
                    </div>

                    <a href="niche-detail.html?id=${niche.id}">
                        <h3>${escapeHTML(niche.name)}</h3>
                        <p>${escapeHTML(niche.description || "No description provided.")}</p>
                    </a>

                    <div class="niche-card-footer">
                        <span>Lead records</span>
                        <strong>${niche.lead_count || 0}</strong>
                    </div>

                    <div style="margin-top:15px">
                        <a href="niche-detail.html?id=${niche.id}"
                            class="btn btn-sm" style="width:100%">
                            Open Niche →
                        </a>
                    </div>
                </div>
            `).join("")
            : `
                <div class="empty-state" style="grid-column:1/-1">
                    <div class="empty-icon">◈</div>
                    <h3>No niches found</h3>
                    <p>Create a niche to start organizing leads.</p>
                    <button class="btn btn-primary" id="empty-create">
                        Create Niche
                    </button>
                </div>
            `;
    }

    async function loadNiches() {
        try {
            allNiches = await API.get("/niches/");

            const totalLeads = allNiches.reduce(
                (sum, niche) => sum + (niche.lead_count || 0), 0
            );

            nicheStats.innerHTML = `
                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Total Niches</span>
                        <span class="stat-icon">◈</span>
                    </div>
                    <div class="stat-value">${allNiches.length}</div>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Total Leads</span>
                        <span class="stat-icon">♧</span>
                    </div>
                    <div class="stat-value">${totalLeads}</div>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Avg Leads / Niche</span>
                        <span class="stat-icon">⌁</span>
                    </div>
                    <div class="stat-value">
                        ${allNiches.length
                            ? Math.round(totalLeads / allNiches.length)
                            : 0}
                    </div>
                </div>

                <div class="stat-card">
                    <div class="stat-top">
                        <span class="stat-label">Empty Niches</span>
                        <span class="stat-icon">○</span>
                    </div>
                    <div class="stat-value">
                        ${allNiches.filter(n => !n.lead_count).length}
                    </div>
                </div>
            `;

            renderNiches(allNiches);

        } catch (error) {
            nicheStats.innerHTML = `
                <div class="panel empty-state" style="grid-column:1/-1">
                    <h3>Unable to load niches</h3>
                    <p>${escapeHTML(error.message)}</p>
                </div>
            `;
            nicheGrid.innerHTML = "";
            showToast(error.message, "error");
        }
    }

    document.querySelector("#add-niche-btn").onclick = () => openModal();

    document.querySelector("#close-niche-modal").onclick = closeModal;
    document.querySelector("#cancel-niche").onclick = closeModal;

    form.addEventListener("submit", async event => {
        event.preventDefault();
        if (!form.reportValidity()) return;

        const id = document.querySelector("#niche-id").value;

        const payload = {
            name: document.querySelector("#niche-name").value.trim(),
            description: document.querySelector("#niche-description").value.trim() || null,
            icp_criteria: document.querySelector("#niche-icp").value.trim() || null
        };

        try {
            if (id) {
                await API.put(`/niches/${id}`, payload);
                showToast("Niche updated successfully");
            } else {
                await API.post("/niches/", payload);
                showToast("Niche created successfully");
            }

            closeModal();
            await loadNiches();
            await refreshNicheNavigation("niches");

        } catch (error) {
            showToast(error.message, "error");
        }
    });

    document.querySelector("#niche-search").addEventListener("input", event => {
        const term = event.target.value.toLowerCase();

        renderNiches(
            allNiches.filter(niche =>
                niche.name.toLowerCase().includes(term) ||
                (niche.description || "").toLowerCase().includes(term)
            )
        );
    });

    nicheGrid.addEventListener("click", async event => {
        const editButton = event.target.closest(".edit-niche");
        const deleteButton = event.target.closest(".delete-niche");
        const emptyCreate = event.target.closest("#empty-create");

        if (emptyCreate) {
            openModal();
            return;
        }

        if (editButton) {
            const niche = allNiches.find(
                item => item.id == editButton.dataset.id
            );

            if (niche) openModal(niche);
        }

        if (deleteButton) {
            const id = deleteButton.dataset.id;

            if (!confirmDelete("Delete this niche? It must have no leads.")) {
                return;
            }

            try {
                await API.delete(`/niches/${id}`);
                showToast("Niche deleted");
                await loadNiches();
                await refreshNicheNavigation("niches");
            } catch (error) {
                showToast(error.message, "error");
            }
        }
    });

    await loadNiches();
}

initNiches();