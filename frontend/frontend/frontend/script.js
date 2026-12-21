
const form = document.getElementById("reportForm");

let reports = JSON.parse(
    localStorage.getItem("civicReports") || "[]"
);

function updateDashboard() {
    document.getElementById("total").textContent =
        reports.length;

    document.getElementById("pending").textContent =
        reports.filter(r => r.status === "Pending").length;

    document.getElementById("resolved").textContent =
        reports.filter(r => r.status === "Resolved").length;

    const list = document.getElementById("reportList");

    if (reports.length === 0) {
        list.innerHTML = "<p>No complaints reported yet.</p>";
        return;
    }

    list.innerHTML = reports.map(r => `
        <div class="report-item">
            <h3>${escapeHTML(r.category)}</h3>
            <p><strong>Ticket:</strong> ${r.id}</p>
            <p><strong>Location:</strong> ${escapeHTML(r.location)}</p>
            <p><strong>Severity:</strong> ${escapeHTML(r.severity)}</p>
            <p><strong>Status:</strong> ${r.status}</p>
        </div>
    `).join("");
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const report = {
        id: "CP-" + Date.now().toString().slice(-7),
        name: document.getElementById("name").value.trim(),
        category: document.getElementById("category").value,
        location: document.getElementById("location").value.trim(),
        description: document.getElementById("description").value.trim(),
        severity: document.getElementById("severity").value,
        status: "Pending"
    };

    if (!report.name || !report.location || !report.description) {
        return;
    }

    reports.unshift(report);

    localStorage.setItem(
        "civicReports",
        JSON.stringify(reports)
    );

    document.getElementById("message").textContent =
        "Complaint submitted! Ticket ID: " + report.id;

    form.reset();
    updateDashboard();
});

updateDashboard();
