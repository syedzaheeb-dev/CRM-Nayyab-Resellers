const API_BASE = window.NICHECRM_API_BASE || "http://127.0.0.1:8000/api";

const API = {
    async request(path, options = {}) {
        const config = {
            ...options,
            headers: {
                "Content-Type": "application/json",
                ...(options.headers || {})
            }
        };

        const response = await fetch(`${API_BASE}${path}`, config);

        const contentType = response.headers.get("content-type");
        let data = null;

        if (contentType && contentType.includes("application/json")) {
            data = await response.json();
        }

        if (!response.ok) {
            const message = data && data.detail ? data.detail : "Request failed";

            throw new Error(
                typeof message === "string"
                    ? message
                    : JSON.stringify(message)
            );
        }

        return data;
    },

    get(path) {
        return this.request(path);
    },

    post(path, body) {
        return this.request(path, {
            method: "POST",
            body: JSON.stringify(body)
        });
    },

    put(path, body) {
        return this.request(path, {
            method: "PUT",
            body: JSON.stringify(body)
        });
    },

    patch(path, params = {}) {
        const query = new URLSearchParams(params).toString();
        return this.request(`${path}${query ? `?${query}` : ""}`, {
            method: "PATCH"
        });
    },

    updateStatus(id, status) {
        return this.patch(`/leads/${id}/status`, { status });
    },

    delete(path) {
        return this.request(path, {
            method: "DELETE"
        });
    }
};

function showToast(message, type = "success") {
    let container = document.querySelector(".toast-container");

    if (!container) {
        container = document.createElement("div");
        container.className = "toast-container";
        document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
        toast.remove();
    }, 3500);
}

function escapeHTML(value) {
    if (value === null || value === undefined) return "";

    return String(value)
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#039;");
}

function formatDate(value) {
    if (!value) return "—";

    const date = new Date(value);

    if (isNaN(date.getTime())) return "—";

    return date.toLocaleDateString();
}

function statusBadge(status) {
    const normalized = (status || "New")
        .toLowerCase()
        .replaceAll(" ", "-");

    return `<span class="badge badge-${escapeHTML(normalized)}">${escapeHTML(status)}</span>`;
}

function priorityClass(priority) {
    return `priority-${(priority || "medium").toLowerCase()}`;
}

function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function confirmDelete(message = "Are you sure you want to delete this record?") {
    return window.confirm(message);
}