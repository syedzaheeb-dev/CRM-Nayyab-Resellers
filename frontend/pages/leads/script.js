async function initLeads() {
    await renderAppShell("leads");

    const content = document.querySelector("#page-content");

    content.innerHTML = `
        <div class="topbar">
            <div class="page-heading">
                <h1>All Leads</h1>
                <p>Manage and organize your business prospects</p>
            </div>

            <div class="top-actions">
                <button class="btn mobile-menu-btn">☰</button>
                <button class="btn btn-primary" id="add-lead-btn">+ Add Lead</button>
            </div>
        </div>

        <div class="stats-grid" id="lead-stats"></div>

        <div class="panel">
            <div class="toolbar">
                <div class="search-box">
                    <span>⌕</span>
                    <input id="lead-search" placeholder="Search businesses, emails, contact...">
                </div>

                <select class="filter-select" id="filter-niche">
                    <option value="">All Niches</option>
                </select>

                <select class="filter-select" id="filter-status">
                    <option value="">All Statuses</option>
                    <option>New</option>
                    <option>Qualified</option>
                    <option>Contacted</option>
                    <option>Follow-up</option>
                    <option>Interested</option>
                    <option>Converted</option>
                    <option>Rejected</option>
                </select>

                <select class="filter-select" id="filter-priority">
                    <option value="">All Priorities</option>
                    <option>High</option>
                    <option>Medium</option>
                    <option>Low</option>
                </select>

                <select class="filter-select" id="filter-country">
                    <option value="">All Countries</option>
                </select>

                <button class="btn" id="reset-filters">Reset</button>
                <button class="btn" id="export-csv">Export CSV</button>
            </div>

            <div class="table-wrap">
                <table>
                    <thead>
                        <tr>
                            <th>Business</th>
                            <th>Niche</th>
                            <th>Location</th>
                            <th>Contact</th>
                            <th>Status</th>
                            <th>Priority</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody id="lead-table"></tbody>
                </table>
            </div>

            <div class="pagination">
                <div class="pagination-info" id="pagination-info"></div>
                <div class="pagination-buttons">
                    <button class="btn btn-sm" id="prev-page">← Prev</button>
                    <button class="btn btn-sm" id="next-page">Next →</button>
                </div>
            </div>
        </div>

        <div class="modal-overlay" id="lead-modal">
            <div class="modal">
                <div class="modal-header">
                    <h2 id="lead-modal-title">Add Lead</h2>
                    <button class="icon-btn" id="close-lead-modal">✕</button>
                </div>

                <div class="modal-body">
                    <form id="lead-form">
                        <input type="hidden" id="lead-id">

                        <div class="form-grid">
                            <div class="section-divider">Business Information</div>

                            <div class="form-group full">
                                <label>Business Name *</label>
                                <input class="form-control" id="business-name"
                                    required maxlength="250">
                            </div>

                            <div class="form-group">
                                <label>Niche *</label>
                                <select class="form-control" id="lead-niche" required></select>
                            </div>

                            <div class="form-group">
                                <label>Business Type</label>
                                <input class="form-control" id="business-type"
                                    placeholder="Retailer, Boutique, Outfitter...">
                            </div>

                            <div class="form-group">
                                <label>Business Model</label>
                                <select class="form-control" id="business-model">
                                    <option value="">Select</option>
                                    <option>Physical Store</option>
                                    <option>Online Store</option>
                                    <option>Physical + Online</option>
                                    <option>Retail</option>
                                    <option>Wholesale</option>
                                    <option>Independent Boutique</option>
                                    <option>Chain</option>
                                    <option>Outfitter</option>
                                    <option>Thrift / Resale</option>
                                    <option>Other</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Website</label>
                                <input class="form-control" id="website"
                                    placeholder="https://">
                            </div>

                            <div class="section-divider">Contact Information</div>

                            <div class="form-group">
                                <label>Contact Person</label>
                                <input class="form-control" id="contact-person">
                            </div>

                            <div class="form-group">
                                <label>Job Title</label>
                                <input class="form-control" id="job-title"
                                    placeholder="Owner, Buyer, Manager...">
                            </div>

                            <div class="form-group">
                                <label>Email</label>
                                <input class="form-control" id="email"
                                    type="email">
                            </div>

                            <div class="form-group">
                                <label>Phone</label>
                                <input class="form-control" id="phone">
                            </div>

                            <div class="form-group">
                                <label>Instagram</label>
                                <input class="form-control" id="instagram">
                            </div>

                            <div class="form-group">
                                <label>Facebook</label>
                                <input class="form-control" id="facebook">
                            </div>

                            <div class="form-group">
                                <label>TikTok</label>
                                <input class="form-control" id="tiktok">
                            </div>

                            <div class="form-group">
                                <label>LinkedIn</label>
                                <input class="form-control" id="linkedin">
                            </div>

                            <div class="form-group full">
                                <label>Other Social Media</label>
                                <input class="form-control" id="other-social">
                            </div>

                            <div class="section-divider">Location</div>

                            <div class="form-group">
                                <label>Country</label>
                                <input class="form-control" id="country">
                            </div>

                            <div class="form-group">
                                <label>State / Province</label>
                                <input class="form-control" id="state">
                            </div>

                            <div class="form-group">
                                <label>City</label>
                                <input class="form-control" id="city">
                            </div>

                            <div class="form-group">
                                <label>Postal Code</label>
                                <input class="form-control" id="postal-code">
                            </div>

                            <div class="form-group full">
                                <label>Address</label>
                                <input class="form-control" id="address">
                            </div>

                            <div class="section-divider">Qualification</div>

                            <div class="form-group">
                                <label>Company Size</label>
                                <input class="form-control" id="company-size"
                                    placeholder="1-5 employees, 1 location...">
                            </div>

                            <div class="form-group">
                                <label>Store Count</label>
                                <input class="form-control" id="store-count"
                                    type="number" min="0">
                            </div>

                            <div class="form-group">
                                <label>Lead Source</label>
                                <input class="form-control" id="lead-source"
                                    placeholder="Google, Instagram, directory...">
                            </div>

                            <div class="form-group">
                                <label>Priority</label>
                                <select class="form-control" id="priority">
                                    <option>Medium</option>
                                    <option>High</option>
                                    <option>Low</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Status</label>
                                <select class="form-control" id="lead-status">
                                    <option>New</option>
                                    <option>Qualified</option>
                                    <option>Contacted</option>
                                    <option>Follow-up</option>
                                    <option>Interested</option>
                                    <option>Converted</option>
                                    <option>Rejected</option>
                                </select>
                            </div>

                            <div class="form-group">
                                <label>Follow-up Date</label>
                                <input class="form-control" id="follow-up-date"
                                    type="datetime-local">
                            </div>

                            <div class="form-group full">
                                <label>Notes / ICP Match / Research</label>
                                <textarea class="form-control" id="notes"
                                    placeholder="Why this business fits your ICP, products they sell, research notes..."></textarea>
                            </div>
                        </div>
                    </form>
                </div>

                <div class="modal-footer">
                    <button class="btn" id="cancel-lead">Cancel</button>
                    <button class="btn btn-primary" id="save-lead"
                        type="submit" form="lead-form">Save Lead</button>
                </div>
            </div>
        </div>

        <div class="modal-overlay" id="view-modal">
            <div class="modal">
                <div class="modal-header">
                    <h2>Lead Details</h2>
                    <button class="icon-btn" id="close-view-modal">✕</button>
                </div>
                <div class="modal-body" id="view-lead-body"></div>
                <div class="modal-footer">
                    <button class="btn" id="close-view">Close</button>
                </div>
            </div>
        </div>
    `;

    const table = document.querySelector("#lead-table");
    const modal = document.querySelector("#lead-modal");
    const form = document.querySelector("#lead-form");

    let niches = [];
    let page = 1;
    const limit = 50;
    let total = 0;
    let leadRequestId = 0;

    const fields = [
        "business-name", "lead-niche", "business-type", "business-model",
        "website", "contact-person", "job-title", "email", "phone",
        "instagram", "facebook", "tiktok", "linkedin", "other-social",
        "country", "state", "city", "postal-code", "address",
        "company-size", "store-count", "lead-source", "priority",
        "lead-status", "follow-up-date", "notes"
    ];

    function getValue(id) {
        return document.getElementById(id).value.trim();
    }

    function setValue(id, value) {
        document.getElementById(id).value = value ?? "";
    }

    function formPayload() {
        const followUp = getValue("follow-up-date");

        return {
            business_name: getValue("business-name"),
            niche_id: Number(getValue("lead-niche")),
            business_type: getValue("business-type") || null,
            business_model: getValue("business-model") || null,
            website: getValue("website") || null,
            contact_person: getValue("contact-person") || null,
            job_title: getValue("job-title") || null,
            email: getValue("email") || null,
            phone: getValue("phone") || null,
            instagram: getValue("instagram") || null,
            facebook: getValue("facebook") || null,
            tiktok: getValue("tiktok") || null,
            linkedin: getValue("linkedin") || null,
            other_social: getValue("other-social") || null,
            country: getValue("country") || null,
            state: getValue("state") || null,
            city: getValue("city") || null,
            postal_code: getValue("postal-code") || null,
            address: getValue("address") || null,
            company_size: getValue("company-size") || null,
            store_count: getValue("store-count")
                ? Number(getValue("store-count"))
                : null,
            lead_source: getValue("lead-source") || null,
            priority: getValue("priority"),
            status: getValue("lead-status"),
            follow_up_date: followUp
                ? new Date(followUp).toISOString()
                : null,
            notes: getValue("notes") || null
        };
    }

    function openModal(lead = null) {
        if (!lead && !niches.length) {
            showToast("Create a niche before adding a lead.", "error");
            return;
        }

        form.reset();

        fields.forEach(id => {
            if (id !== "lead-niche") setValue(id, "");
        });

        setValue("lead-id", lead?.id || "");
        setValue("business-name", lead?.business_name);
        setValue(
            "lead-niche",
            lead?.niche_id || getQueryParam("niche_id") || ""
        );
        setValue("business-type", lead?.business_type);
        setValue("business-model", lead?.business_model);
        setValue("website", lead?.website);
        setValue("contact-person", lead?.contact_person);
        setValue("job-title", lead?.job_title);
        setValue("email", lead?.email);
        setValue("phone", lead?.phone);
        setValue("instagram", lead?.instagram);
        setValue("facebook", lead?.facebook);
        setValue("tiktok", lead?.tiktok);
        setValue("linkedin", lead?.linkedin);
        setValue("other-social", lead?.other_social);
        setValue("country", lead?.country);
        setValue("state", lead?.state);
        setValue("city", lead?.city);
        setValue("postal-code", lead?.postal_code);
        setValue("address", lead?.address);
        setValue("company-size", lead?.company_size);
        setValue("store-count", lead?.store_count);
        setValue("lead-source", lead?.lead_source);
        setValue("priority", lead?.priority || "Medium");
        setValue("lead-status", lead?.status || "New");
        setValue("notes", lead?.notes);

        if (lead?.follow_up_date) {
            const date = new Date(lead.follow_up_date);
            const localDate = new Date(
                date.getTime() - date.getTimezoneOffset() * 60000
            ).toISOString().slice(0, 16);

            setValue("follow-up-date", localDate);
        }

        document.querySelector("#lead-modal-title").textContent =
            lead ? "Edit Lead" : "Add Lead";

        modal.classList.add("show");
    }

    function closeModal() {
        modal.classList.remove("show");
    }

    function nicheName(id) {
        return niches.find(n => n.id === id)?.name || "—";
    }

    function renderTable(leads) {
        table.innerHTML = leads.length
            ? leads.map(lead => `
                <tr>
                    <td>
                        <div class="business-cell">
                            ${escapeHTML(lead.business_name)}
                        </div>
                        <div class="business-sub">
                            ${escapeHTML(lead.business_type || "")}
                        </div>
                    </td>

                    <td>${escapeHTML(nicheName(lead.niche_id))}</td>

                    <td>
                        ${escapeHTML(
                [lead.city, lead.state, lead.country]
                    .filter(Boolean).join(", ") || "—"
            )}
                    </td>

                    <td>
                        ${escapeHTML(lead.contact_person || lead.email || lead.phone || "—")}
                    </td>

                    <td>
                        <select class="filter-select status-change"
                            data-id="${lead.id}"
                            data-previous="${escapeHTML(lead.status)}"
                            style="min-width:115px;padding:6px;font-size:11px">
                            ${[
                    "New", "Qualified", "Contacted",
                    "Follow-up", "Interested", "Converted", "Rejected"
                ].map(status => `
                                <option ${status === lead.status ? "selected" : ""}>
                                    ${status}
                                </option>
                            `).join("")}
                        </select>
                    </td>

                    <td>
                        <span class="${priorityClass(lead.priority)}">
                            ${escapeHTML(lead.priority || "Medium")}
                        </span>
                    </td>

                    <td>
                        <div class="table-actions">
                            <button class="icon-btn view-lead"
                                data-id="${lead.id}" title="View">◉</button>
                            <button class="icon-btn edit-lead"
                                data-id="${lead.id}" title="Edit">✎</button>
                            <button class="icon-btn delete-lead"
                                data-id="${lead.id}" title="Delete">⌫</button>
                        </div>
                    </td>
                </tr>
            `).join("")
            : `<tr><td colspan="7">
                <div class="empty-state">
                    <div class="empty-icon">♧</div>
                    <h3>No leads found</h3>
                    <p>Try changing your filters or add a lead.</p>
                </div>
            </td></tr>`;
    }

    async function loadStats() {
        try {
            const data = await API.get("/dashboard/stats");
            document.querySelector("#lead-stats").innerHTML = `
            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Total Leads</span>
                    <span class="stat-icon">♧</span>
                </div>
                <div class="stat-value">${data.total_leads}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">New</span>
                    <span class="stat-icon">＋</span>
                </div>
                <div class="stat-value">${data.status_counts.New || 0}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Contacted</span>
                    <span class="stat-icon">↗</span>
                </div>
                <div class="stat-value">${data.status_counts.Contacted || 0}</div>
            </div>

            <div class="stat-card">
                <div class="stat-top">
                    <span class="stat-label">Follow-up</span>
                    <span class="stat-icon">◷</span>
                </div>
                <div class="stat-value">${data.status_counts["Follow-up"] || 0}</div>
            </div>
        `;
        } catch (error) {
            document.querySelector("#lead-stats").innerHTML = `
                <div class="panel empty-state" style="grid-column:1/-1">
                    <h3>Unable to load lead statistics</h3>
                    <p>${escapeHTML(error.message)}</p>
                </div>
            `;
            showToast(error.message, "error");
        }
    }

    function collectFilters() {
        const params = new URLSearchParams();

        const search = getValue("lead-search");
        const niche = getValue("filter-niche");
        const status = getValue("filter-status");
        const priority = getValue("filter-priority");
        const country = getValue("filter-country");

        if (search) params.set("search", search);
        if (niche) params.set("niche_id", niche);
        if (status) params.set("status", status);
        if (priority) params.set("priority", priority);
        if (country) params.set("country", country);

        params.set("page", page);
        params.set("limit", limit);

        return params.toString();
    }

    async function fetchAllLeads(filters = new URLSearchParams()) {
        const params = new URLSearchParams(filters);
        params.delete("page");
        params.delete("limit");

        const leads = [];
        let pageNumber = 1;
        let totalRecords = Infinity;

        while (leads.length < totalRecords) {
            params.set("page", String(pageNumber));
            params.set("limit", "200");

            const result = await API.get(`/leads/?${params.toString()}`);
            leads.push(...result.results);
            totalRecords = result.total;

            if (!result.results.length) break;
            pageNumber++;
        }

        return leads;
    }

    async function loadLeads() {
        const requestId = ++leadRequestId;

        try {
            const result = await API.get(`/leads/?${collectFilters()}`);
            if (requestId !== leadRequestId) return;

            total = result.total;

            renderTable(result.results);

            document.querySelector("#pagination-info").textContent =
                `Page ${page} · ${total} records`;

            document.querySelector("#prev-page").disabled = page <= 1;

            document.querySelector("#next-page").disabled =
                page * limit >= total;

        } catch (error) {
            if (requestId !== leadRequestId) return;
            table.innerHTML = `<tr><td colspan="7"><div class="empty-state">
                <h3>Unable to load leads</h3>
                <p>${escapeHTML(error.message)}</p>
            </div></td></tr>`;
            showToast(error.message, "error");
        }
    }

    async function populateFilters() {
        niches = await API.get("/niches/");
        const selectedNiche = document.querySelector("#filter-niche").value ||
            getQueryParam("niche_id") || "";
        const selectedCountry = document.querySelector("#filter-country").value;

        const nicheOptions = niches.map(niche => `
            <option value="${niche.id}">${escapeHTML(niche.name)}</option>
        `).join("");

        document.querySelector("#lead-niche").innerHTML = `
            <option value="">Select niche</option>
            ${nicheOptions}
        `;

        document.querySelector("#filter-niche").innerHTML = `
            <option value="">All Niches</option>
            ${nicheOptions}
        `;

        if (niches.some(niche => String(niche.id) === selectedNiche)) {
            document.querySelector("#filter-niche").value = selectedNiche;
        }

        const allLeads = await fetchAllLeads();

        const countries = [...new Set(
            allLeads.map(lead => lead.country).filter(Boolean)
        )].sort();

        document.querySelector("#filter-country").innerHTML = `
            <option value="">All Countries</option>
            ${countries.map(country => `
                <option>${escapeHTML(country)}</option>
            `).join("")}
        `;

        if (countries.includes(selectedCountry)) {
            document.querySelector("#filter-country").value = selectedCountry;
        }
    }

    async function refresh() {
        await Promise.all([loadStats(), loadLeads()]);
    }

    document.querySelector("#add-lead-btn").onclick = () => openModal();

    document.querySelector("#close-lead-modal").onclick = closeModal;
    document.querySelector("#cancel-lead").onclick = closeModal;

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const id = getValue("lead-id");
        const payload = formPayload();

        try {
            if (id) {
                await API.put(`/leads/${id}`, payload);
                showToast("Lead updated");
            } else {
                await API.post("/leads/", payload);
                showToast("Lead created");
            }

            closeModal();
            await populateFilters();
            await refresh();

        } catch (error) {
            showToast(error.message, "error");
        }
    });

    document.querySelector("#lead-search").addEventListener("input", () => {
        page = 1;
        loadLeads();
    });

    [
        "#filter-niche", "#filter-status", "#filter-priority",
        "#filter-country"
    ].forEach(selector => {
        document.querySelector(selector).addEventListener("change", () => {
            page = 1;
            loadLeads();
        });
    });

    document.querySelector("#reset-filters").onclick = () => {
        document.querySelector("#lead-search").value = "";
        document.querySelector("#filter-niche").value = "";
        document.querySelector("#filter-status").value = "";
        document.querySelector("#filter-priority").value = "";
        document.querySelector("#filter-country").value = "";
        page = 1;
        loadLeads();
    };
    document.querySelector("#export-csv").onclick = async () => {
        try {
            // Export all matching records, not just the current page.
            const rows = await fetchAllLeads(new URLSearchParams(collectFilters()));

            if (!rows.length) {
                showToast("No leads to export", "error");
                return;
            }

            const headers = [
                "Business Name", "Niche", "Business Type", "Business Model",
                "Website", "Email", "Phone", "Instagram", "Facebook",
                "TikTok", "LinkedIn", "Country", "State", "City",
                "Address", "Postal Code", "Contact Person", "Job Title",
                "Company Size", "Store Count", "Lead Source", "Status",
                "Priority", "Notes", "Created At"
            ];

            const values = rows.map(lead => [
                lead.business_name,
                nicheName(lead.niche_id),
                lead.business_type,
                lead.business_model,
                lead.website,
                lead.email,
                lead.phone,
                lead.instagram,
                lead.facebook,
                lead.tiktok,
                lead.linkedin,
                lead.country,
                lead.state,
                lead.city,
                lead.address,
                lead.postal_code,
                lead.contact_person,
                lead.job_title,
                lead.company_size,
                lead.store_count,
                lead.lead_source,
                lead.status,
                lead.priority,
                lead.notes,
                lead.created_at
            ]);

            const csvCell = value => {
                let text = String(value ?? "");

                // Avoid spreadsheet formula injection in exported data.
                if (/^[=+\-@\t\r]/.test(text)) {
                    text = "'" + text;
                }

                return `"${text.replaceAll('"', '""')}"`;
            };

            const csv = [
                headers.map(csvCell).join(","),
                ...values.map(row => row.map(csvCell).join(","))
            ].join("\r\n");

            const blob = new Blob(["\uFEFF" + csv], {
                type: "text/csv;charset=utf-8"
            });

            const url = URL.createObjectURL(blob);
            const link = document.createElement("a");

            link.href = url;
            link.download = "nichecrm-leads.csv";
            link.style.display = "none";
            document.body.appendChild(link);
            link.click();
            link.remove();

            setTimeout(() => URL.revokeObjectURL(url), 1000);

            showToast("CSV exported");
        } catch (error) {
            showToast(error.message, "error");
        }
    };
    document.querySelector("#prev-page").onclick = () => {
        if (page > 1) {
            page--;
            loadLeads();
        }
    };

    document.querySelector("#next-page").onclick = () => {
        if (page * limit < total) {
            page++;
            loadLeads();
        }
    };

    table.addEventListener("change", async event => {
        const select = event.target.closest(".status-change");

        if (!select) return;

        try {
            await API.updateStatus(select.dataset.id, select.value);
            showToast("Status updated");
            await refresh();
        } catch (error) {
            select.value = select.dataset.previous;
            showToast(error.message, "error");
        }
    });

    table.addEventListener("click", async event => {
        const editButton = event.target.closest(".edit-lead");
        const deleteButton = event.target.closest(".delete-lead");
        const viewButton = event.target.closest(".view-lead");

        if (editButton) {
            try {
                const lead = await API.get(`/leads/${editButton.dataset.id}`);
                openModal(lead);
            } catch (error) {
                showToast(error.message, "error");
            }
        }

        if (deleteButton) {
            if (!confirmDelete("Delete this lead permanently?")) return;

            try {
                await API.delete(`/leads/${deleteButton.dataset.id}`);
                showToast("Lead deleted");
                await populateFilters();
                await refresh();
            } catch (error) {
                showToast(error.message, "error");
            }
        }

        if (viewButton) {
            try {
                const lead = await API.get(`/leads/${viewButton.dataset.id}`);

                const viewBody = document.querySelector("#view-lead-body");

                const fields = [
                    ["Business Name", lead.business_name],
                    ["Niche", nicheName(lead.niche_id)],
                    ["Business Type", lead.business_type],
                    ["Business Model", lead.business_model],
                    ["Website", lead.website],
                    ["Email", lead.email],
                    ["Phone", lead.phone],
                    ["Contact Person", lead.contact_person],
                    ["Job Title", lead.job_title],
                    ["Instagram", lead.instagram],
                    ["Facebook", lead.facebook],
                    ["TikTok", lead.tiktok],
                    ["LinkedIn", lead.linkedin],
                    ["Other Social", lead.other_social],
                    ["Country", lead.country],
                    ["State", lead.state],
                    ["City", lead.city],
                    ["Address", lead.address],
                    ["Postal Code", lead.postal_code],
                    ["Company Size", lead.company_size],
                    ["Store Count", lead.store_count],
                    ["Lead Source", lead.lead_source],
                    ["Status", lead.status],
                    ["Priority", lead.priority],
                    ["Follow-up", formatDate(lead.follow_up_date)],
                    ["Notes", lead.notes],
                    ["Created", formatDate(lead.created_at)]
                ];

                viewBody.innerHTML = `
                    <div class="form-grid">
                        ${fields.map(([label, value]) => `
                            <div class="form-group ${label === "Notes" ? "full" : ""}">
                                <label>${escapeHTML(label)}</label>
                                <div class="form-control"
                                    style="min-height:40px;overflow-wrap:anywhere">
                                    ${escapeHTML(value || "—")}
                                </div>
                            </div>
                        `).join("")}
                    </div>
                `;

                document.querySelector("#view-modal").classList.add("show");

            } catch (error) {
                showToast(error.message, "error");
            }
        }
    });

    document.querySelector("#close-view-modal").onclick = () => {
        document.querySelector("#view-modal").classList.remove("show");
    };

    document.querySelector("#close-view").onclick = () => {
        document.querySelector("#view-modal").classList.remove("show");
    };

    try {
        await populateFilters();

        const initialNiche = getQueryParam("niche_id");
        if (initialNiche) {
            document.querySelector("#filter-niche").value = initialNiche;
        }

        const initialStatus = getQueryParam("status");
        if (initialStatus) {
            document.querySelector("#filter-status").value = initialStatus;
        }

        await refresh();
    } catch (error) {
        showToast(error.message, "error");
        table.innerHTML = `<tr><td colspan="7"><div class="empty-state">
            <h3>Unable to initialize leads</h3>
            <p>${escapeHTML(error.message)}</p>
        </div></td></tr>`;
    }
}
initLeads().then(() => {
    if (getQueryParam("add") === "1") {
        document.querySelector("#add-lead-btn")?.click();
    }
});