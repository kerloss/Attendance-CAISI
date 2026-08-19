// ============================================
// CAISI ATTEND - AUDIT LOG
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Audit Log Started");


    // ============================================
    // STORAGE KEYS
    // ============================================

    const AUDIT_KEY = "CAISI_audit_logs";

    const EMPLOYEES_KEY = "CAISI_employees";


    // ============================================
    // STATE
    // ============================================

    let allLogs = [];

    let filteredLogs = [];

    let allEmployees = [];


    // ============================================
    // ELEMENTS
    // ============================================

    const tableBody =
        document.getElementById("auditTableBody");

    const searchInput =
        document.getElementById("auditSearch");

    const dateFrom =
        document.getElementById("auditDateFrom");

    const dateTo =
        document.getElementById("auditDateTo");

    const actionSelect =
        document.getElementById("auditAction");

    const applyFilter =
        document.getElementById("applyAuditFilter");

    const clearFilter =
        document.getElementById("clearAuditFilter");

    const clearLogs =
        document.getElementById("clearAuditLogs");


    // ============================================
    // STATISTICS
    // ============================================

    const totalLogs =
        document.getElementById("totalAuditLogs");

    const modificationCount =
        document.getElementById("modificationCount");

    const adminCount =
        document.getElementById("adminCount");

    const todayLogs =
        document.getElementById("todayAuditLogs");

    const visibleCount =
        document.getElementById("visibleAuditCount");

    const resultText =
        document.getElementById("auditResultText");


    // ============================================
    // MODAL
    // ============================================

    const modal =
        document.getElementById("auditModal");

    const modalBody =
        document.getElementById("auditModalBody");

    const modalEmployee =
        document.getElementById("modalEmployee");

    const closeModal =
        document.getElementById("closeAuditModal");


    // ============================================
    // DATA FILE
    // ============================================

    const connectDataFile =
        document.getElementById("connectDataFile");

    const auditDataFileInput =
        document.getElementById("auditDataFileInput");


    // ============================================
    // GET AUDIT LOGS
    // ============================================

    function getAuditLogs() {

        try {

            const data =
                localStorage.getItem(AUDIT_KEY);

            if (!data) {
                return [];
            }

            const logs =
                JSON.parse(data);

            return Array.isArray(logs)
                ? logs
                : [];

        }

        catch (error) {

            console.error(
                "Error reading audit logs:",
                error
            );

            return [];

        }

    }


    // ============================================
    // SAVE AUDIT LOGS
    // ============================================

    function saveAuditLogs(logs) {

        try {

            localStorage.setItem(
                AUDIT_KEY,
                JSON.stringify(logs)
            );

            return true;

        }

        catch (error) {

            console.error(
                "Error saving audit logs:",
                error
            );

            return false;

        }

    }


    // ============================================
    // GET EMPLOYEES
    // ============================================

    function getEmployees() {

        try {

            const data =
                localStorage.getItem(
                    EMPLOYEES_KEY
                );

            if (!data) {
                return [];
            }

            const employees =
                JSON.parse(data);

            return Array.isArray(employees)
                ? employees
                : [];

        }

        catch (error) {

            console.error(
                "Error reading employees:",
                error
            );

            return [];

        }

    }


    // ============================================
    // LOAD LOGS
    // ============================================

    function loadLogs() {

        allLogs =
            getAuditLogs();

        allLogs.sort(
            function (a, b) {

                return (
                    getLogDate(b) -
                    getLogDate(a)
                );

            }
        );

        filteredLogs =
            [...allLogs];

    }


    // ============================================
    // GET LOG DATE
    // ============================================

    function getLogDate(log) {

        const value =
            log.modifiedAt ??
            log.timestamp ??
            log.date ??
            log.createdAt ??
            null;

        if (!value) {
            return 0;
        }

        const date =
            new Date(value);

        if (
            isNaN(
                date.getTime()
            )
        ) {

            return 0;

        }

        return date.getTime();

    }


    // ============================================
    // EMPLOYEE NAME
    // ============================================

    function getEmployeeName(log) {

        return (
            log.employeeName ??
            log.employee ??
            "Unknown Employee"
        );

    }


    // ============================================
    // EMPLOYEE CODE
    // ============================================

    function getEmployeeCode(log) {

        if (log.employeeCode) {
            return log.employeeCode;
        }

        if (log.empId) {
            return log.empId;
        }

        const employeeId =
            log.employeeId ??
            log.employee_id ??
            null;

        if (!employeeId) {
            return "-";
        }

        const employee =
            allEmployees.find(
                function (employee) {

                    const id =
                        employee.id ??
                        employee.employeeId;

                    return (
                        String(id) ===
                        String(employeeId)
                    );

                }
            );

        if (employee) {

            return (
                employee.code ??
                employee.empId ??
                employee.employeeCode ??
                "-"
            );

        }

        return "-";

    }


    // ============================================
    // MODIFIED BY
    // ============================================

    function getModifiedBy(log) {

        return (
            log.modifiedBy ??
            log.editedBy ??
            log.user ??
            "Admin"
        );

    }


    // ============================================
    // REASON
    // ============================================

    function getReason(log) {

        return (
            log.reason ??
            log.editReason ??
            "No reason provided"
        );

    }


    // ============================================
    // GET CHANGES
    // ============================================

    function getChanges(log) {

        if (
            Array.isArray(log.changes)
        ) {

            return log.changes;

        }

        const changes = [];


        if (
            log.oldCheckIn !== undefined ||
            log.newCheckIn !== undefined
        ) {

            changes.push({

                field: "Check In",

                oldValue:
                    log.oldCheckIn ?? "-",

                newValue:
                    log.newCheckIn ?? "-"

            });

        }


        if (
            log.oldCheckOut !== undefined ||
            log.newCheckOut !== undefined
        ) {

            changes.push({

                field: "Check Out",

                oldValue:
                    log.oldCheckOut ?? "-",

                newValue:
                    log.newCheckOut ?? "-"

            });

        }


        if (
            log.oldDate !== undefined ||
            log.newDate !== undefined
        ) {

            changes.push({

                field: "Date",

                oldValue:
                    log.oldDate ?? "-",

                newValue:
                    log.newDate ?? "-"

            });

        }


        return changes;

    }


    // ============================================
    // GET ACTION
    // ============================================

    function getAction(log) {

        if (log.action) {

            return String(
                log.action
            );

        }

        if (
            getChanges(log).length > 0
        ) {

            return "Attendance Modified";

        }

        return "Activity";

    }


    // ============================================
    // ACTION TYPE
    // ============================================

    function getActionType(log) {

        const action =
            getAction(log)
                .toLowerCase();

        if (
            action.includes("check in") ||
            action.includes("check-in") ||
            action.includes("checkin")
        ) {

            return "checkin";

        }

        if (
            action.includes("check out") ||
            action.includes("check-out") ||
            action.includes("checkout")
        ) {

            return "checkout";

        }

        if (
            action.includes("delete")
        ) {

            return "delete";

        }

        return "edit";

    }


    // ============================================
    // FORMAT DATE
    // ============================================

    function formatDate(value) {

        if (!value) {
            return "-";
        }

        const date =
            new Date(value);

        if (
            isNaN(
                date.getTime()
            )
        ) {

            return String(value);

        }

        return date.toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );

    }


    // ============================================
    // FORMAT TIME
    // ============================================

    function formatTime(value) {

        if (!value) {
            return "-";
        }

        const date =
            new Date(value);

        if (
            isNaN(
                date.getTime()
            )
        ) {

            return "-";

        }

        return date.toLocaleTimeString(
            "en-US",
            {
                hour: "2-digit",
                minute: "2-digit"
            }
        );

    }


    // ============================================
    // INITIALS
    // ============================================

    function getInitials(name) {

        if (!name) {
            return "??";
        }

        const parts =
            String(name)
                .trim()
                .split(/\s+/);

        if (
            parts.length === 1
        ) {

            return parts[0]
                .substring(0, 2)
                .toUpperCase();

        }

        return (
            parts[0][0] +
            parts[parts.length - 1][0]
        ).toUpperCase();

    }


    // ============================================
    // ESCAPE HTML
    // ============================================

    function escapeHtml(value) {

        return String(
            value ?? ""
        )
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");

    }


    // ============================================
    // STATISTICS
    // ============================================

    function renderStatistics() {

        if (totalLogs) {

            totalLogs.textContent =
                allLogs.length;

        }


        if (modificationCount) {

            const count =
                allLogs.filter(
                    function (log) {

                        return (
                            getChanges(log)
                                .length > 0
                        );

                    }
                ).length;

            modificationCount.textContent =
                count;

        }


        if (adminCount) {

            const admins =
                new Set();

            allLogs.forEach(
                function (log) {

                    admins.add(
                        getModifiedBy(log)
                    );

                }
            );

            adminCount.textContent =
                admins.size;

        }


        if (todayLogs) {

            const today =
                getToday();

            const count =
                allLogs.filter(
                    function (log) {

                        const timestamp =
                            getLogDate(log);

                        if (!timestamp) {
                            return false;
                        }

                        const date =
                            new Date(timestamp);

                        const dateString =
                            date.getFullYear() +
                            "-" +
                            String(
                                date.getMonth() + 1
                            ).padStart(2, "0") +
                            "-" +
                            String(
                                date.getDate()
                            ).padStart(2, "0");

                        return (
                            dateString === today
                        );

                    }
                ).length;

            todayLogs.textContent =
                count;

        }

    }


    // ============================================
    // TODAY
    // ============================================

    function getToday() {

        const now =
            new Date();

        return (
            now.getFullYear() +
            "-" +
            String(
                now.getMonth() + 1
            ).padStart(2, "0") +
            "-" +
            String(
                now.getDate()
            ).padStart(2, "0")
        );

    }


    // ============================================
    // RENDER TABLE
    // ============================================

    function renderTable() {

        if (!tableBody) {
            return;
        }

        if (
            filteredLogs.length === 0
        ) {

            tableBody.innerHTML = `

                <tr>

                    <td
                        colspan="6"
                        class="audit-empty"
                    >

                        <i class="fa-solid fa-clock-rotate-left"></i>

                        <strong>
                            No activity found
                        </strong>

                        <span>
                            Attendance modifications will appear here.
                        </span>

                    </td>

                </tr>

            `;

            updateResultCount();

            return;

        }


        tableBody.innerHTML =
            filteredLogs
                .map(
                    function (log, index) {

                        return createRow(
                            log,
                            index
                        );

                    }
                )
                .join("");

        updateResultCount();

    }


    // ============================================
    // CREATE ROW
    // ============================================

    function createRow(log, index) {

        const employee =
            getEmployeeName(log);

        const action =
            getAction(log);

        const actionType =
            getActionType(log);

        const modifiedBy =
            getModifiedBy(log);

        const changes =
            getChanges(log);

        const timestamp =
            getLogDate(log);


        let changeHtml = "-";


        if (
            changes.length > 0
        ) {

            const first =
                changes[0];

            changeHtml = `

                <div class="audit-change">

                    <span class="audit-old">

                        ${escapeHtml(
                first.oldValue ?? "-"
            )}

                    </span>

                    <span class="audit-arrow">
                        →
                    </span>

                    <span class="audit-new">

                        ${escapeHtml(
                first.newValue ?? "-"
            )}

                    </span>

                </div>

            `;


            if (
                changes.length > 1
            ) {

                changeHtml += `

                    <small>

                        +${changes.length - 1}
                        more change(s)

                    </small>

                `;

            }

        }


        return `

            <tr>

                <td>

                    <div class="audit-employee">

                        <div class="audit-avatar">

                            ${getInitials(
            employee
        )}

                        </div>

                        <div>

                            <strong>

                                ${escapeHtml(
            employee
        )}

                            </strong>

                            <span>

                                ID :
                                ${escapeHtml(
            getEmployeeCode(log)
        )}

                            </span>

                        </div>

                    </div>

                </td>


                <td>

                    <span
                        class="audit-action ${actionType}"
                    >

                        <i class="${getActionIcon(
            actionType
        )}"></i>

                        ${escapeHtml(
            action
        )}

                    </span>

                </td>


                <td>

                    ${changeHtml}

                </td>


                <td>

                    <div class="modified-by">

                        <i class="fa-solid fa-user-shield"></i>

                        ${escapeHtml(
            modifiedBy
        )}

                    </div>

                </td>


                <td>

                    <div class="audit-date">

                        <strong>

                            ${formatDate(
            timestamp
        )}

                        </strong>

                        <span>

                            ${formatTime(
            timestamp
        )}

                        </span>

                    </div>

                </td>


                <td>

                    <button
                        type="button"
                        class="audit-view-btn"
                        data-index="${index}"
                        title="View Details"
                    >

                        <i class="fa-solid fa-eye"></i>

                    </button>

                </td>

            </tr>

        `;

    }


    // ============================================
    // ACTION ICON
    // ============================================

    function getActionIcon(type) {

        if (type === "checkin") {

            return "fa-solid fa-right-to-bracket";

        }

        if (type === "checkout") {

            return "fa-solid fa-right-from-bracket";

        }

        if (type === "delete") {

            return "fa-solid fa-trash";

        }

        return "fa-solid fa-pen";

    }


    // ============================================
    // RESULT COUNT
    // ============================================

    function updateResultCount() {

        if (visibleCount) {

            visibleCount.textContent =
                filteredLogs.length;

        }

        if (resultText) {

            if (
                filteredLogs.length ===
                allLogs.length
            ) {

                resultText.textContent =
                    "Showing all activities";

            }

            else {

                resultText.textContent =
                    `Showing ${filteredLogs.length} filtered activities`;

            }

        }

    }


    // ============================================
    // FILTER
    // ============================================

    function applyFilters() {

        const search =
            (
                searchInput?.value ?? ""
            )
                .trim()
                .toLowerCase();

        const from =
            dateFrom?.value ?? "";

        const to =
            dateTo?.value ?? "";

        const action =
            actionSelect?.value ?? "all";


        filteredLogs =
            allLogs.filter(
                function (log) {

                    if (search) {

                        const employee =
                            getEmployeeName(log)
                                .toLowerCase();

                        const actionText =
                            getAction(log)
                                .toLowerCase();

                        const modifiedBy =
                            getModifiedBy(log)
                                .toLowerCase();

                        const reason =
                            getReason(log)
                                .toLowerCase();

                        const found =
                            employee.includes(search) ||
                            actionText.includes(search) ||
                            modifiedBy.includes(search) ||
                            reason.includes(search);

                        if (!found) {
                            return false;
                        }

                    }


                    const timestamp =
                        getLogDate(log);


                    if (
                        from &&
                        timestamp
                    ) {

                        const start =
                            new Date(
                                from +
                                "T00:00:00"
                            ).getTime();

                        if (
                            timestamp < start
                        ) {

                            return false;

                        }

                    }


                    if (
                        to &&
                        timestamp
                    ) {

                        const end =
                            new Date(
                                to +
                                "T23:59:59"
                            ).getTime();

                        if (
                            timestamp > end
                        ) {

                            return false;

                        }

                    }


                    if (
                        action !== "all"
                    ) {

                        if (
                            getActionType(log) !==
                            action
                        ) {

                            return false;

                        }

                    }


                    return true;

                }
            );


        renderTable();

    }


    // ============================================
    // RESET FILTERS
    // ============================================

    function resetFilters() {

        if (searchInput) {
            searchInput.value = "";
        }

        if (dateFrom) {
            dateFrom.value = "";
        }

        if (dateTo) {
            dateTo.value = "";
        }

        if (actionSelect) {
            actionSelect.value = "all";
        }

        filteredLogs =
            [...allLogs];

        renderTable();

    }


    // ============================================
    // OPEN DETAILS
    // ============================================

    function openDetails(index) {

        const log =
            filteredLogs[index];

        if (!log) {
            return;
        }

        const employee =
            getEmployeeName(log);

        if (modalEmployee) {

            modalEmployee.textContent =
                employee;

        }

        const changes =
            getChanges(log);

        let changesHtml = "";


        if (
            changes.length === 0
        ) {

            changesHtml = `

                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Changes
                    </span>

                    <span class="audit-detail-value">
                        No detailed changes
                    </span>

                </div>

            `;

        }

        else {

            changesHtml =
                changes.map(
                    function (change) {

                        return `

                            <div class="audit-detail-row">

                                <span class="audit-detail-label">

                                    ${escapeHtml(
                            change.field ??
                            "Field"
                        )}

                                </span>

                                <span class="audit-detail-value">

                                    <span style="
                                        color:#dc2626;
                                        text-decoration:line-through;
                                    ">

                                        ${escapeHtml(
                            change.oldValue ?? "-"
                        )}

                                    </span>

                                    <span style="
                                        margin:0 7px;
                                        color:#94a3b8;
                                    ">

                                        →

                                    </span>

                                    <span style="
                                        color:#16a34a;
                                    ">

                                        ${escapeHtml(
                            change.newValue ?? "-"
                        )}

                                    </span>

                                </span>

                            </div>

                        `;

                    }
                )
                    .join("");

        }


        const timestamp =
            getLogDate(log);


        if (modalBody) {

            modalBody.innerHTML = `

                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Employee ID
                    </span>

                    <span class="audit-detail-value">

                        ${escapeHtml(
                getEmployeeCode(log)
            )}

                    </span>

                </div>


                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Action
                    </span>

                    <span class="audit-detail-value">

                        ${escapeHtml(
                getAction(log)
            )}

                    </span>

                </div>


                ${changesHtml}


                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Modified By
                    </span>

                    <span class="audit-detail-value">

                        ${escapeHtml(
                getModifiedBy(log)
            )}

                    </span>

                </div>


                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Date & Time
                    </span>

                    <span class="audit-detail-value">

                        ${formatDate(timestamp)}
                        -
                        ${formatTime(timestamp)}

                    </span>

                </div>


                <div class="audit-detail-row">

                    <span class="audit-detail-label">
                        Reason
                    </span>

                    <span class="audit-detail-value">

                        ${escapeHtml(
                getReason(log)
            )}

                    </span>

                </div>

            `;

        }


        if (modal) {

            modal.classList.add("show");

        }

    }


    // ============================================
    // CLOSE DETAILS
    // ============================================

    function closeDetails() {

        if (modal) {

            modal.classList.remove("show");

        }

    }


    // ============================================
    // CLEAR LOGS
    // ============================================

    function deleteAllLogs() {

        if (
            allLogs.length === 0
        ) {

            alert(
                "There are no audit logs to clear."
            );

            return;

        }


        const confirmed =
            confirm(
                "Are you sure you want to delete ALL audit logs?"
            );


        if (!confirmed) {
            return;
        }


        localStorage.removeItem(
            AUDIT_KEY
        );


        allLogs = [];

        filteredLogs = [];


        renderStatistics();

        renderTable();


        alert(
            "All audit logs have been cleared."
        );

    }


    // ============================================
    // CONNECT DATA FILE
    // ============================================

    function connectDataFileHandler() {

        console.log(
            "Connect Data File clicked"
        );


        if (!auditDataFileInput) {

            alert(
                "Data file input is missing from the page."
            );

            return;

        }


        auditDataFileInput.click();

    }


    // ============================================
    // EXPORT AUDIT DATA
    // ============================================

    function exportAuditData() {

        const data = {

            system:
                "CAISI Attend",

            type:
                "Audit Logs",

            exportedAt:
                new Date().toISOString(),

            auditLogs:
                getAuditLogs()

        };


        const json =
            JSON.stringify(
                data,
                null,
                4
            );


        const blob =
            new Blob(
                [json],
                {
                    type:
                        "application/json"
                }
            );


        const url =
            URL.createObjectURL(
                blob
            );


        const link =
            document.createElement(
                "a"
            );


        link.href = url;

        link.download =
            "CAISI_Audit_Backup_" +
            getToday() +
            ".json";


        document.body.appendChild(
            link
        );


        link.click();


        document.body.removeChild(
            link
        );


        URL.revokeObjectURL(
            url
        );


        console.log(
            "Audit backup exported"
        );

    }


    // ============================================
    // IMPORT / RESTORE AUDIT DATA
    // ============================================

    function restoreAuditData(event) {

        const file =
            event.target.files[0];


        if (!file) {
            return;
        }


        const reader =
            new FileReader();


        reader.onload =
            function () {

                try {

                    const imported =
                        JSON.parse(
                            reader.result
                        );


                    let logs = null;


                    // ==========================
                    // FORMAT 1
                    // ==========================

                    if (
                        Array.isArray(imported)
                    ) {

                        logs =
                            imported;

                    }


                    // ==========================
                    // FORMAT 2
                    // ==========================

                    else if (
                        Array.isArray(
                            imported.auditLogs
                        )
                    ) {

                        logs =
                            imported.auditLogs;

                    }


                    if (!logs) {

                        alert(
                            "Invalid audit data file."
                        );

                        return;

                    }


                    const confirmed =
                        confirm(
                            "Restore " +
                            logs.length +
                            " audit logs?\n\n" +
                            "Current audit logs will be replaced."
                        );


                    if (!confirmed) {
                        return;
                    }


                    const saved =
                        saveAuditLogs(
                            logs
                        );


                    if (!saved) {

                        alert(
                            "Could not restore audit logs."
                        );

                        return;

                    }


                    // Refresh

                    allEmployees =
                        getEmployees();

                    loadLogs();

                    renderStatistics();

                    applyFilters();


                    alert(
                        "Audit logs restored successfully."
                    );


                    console.log(
                        "Audit logs restored:",
                        logs
                    );

                }

                catch (error) {

                    console.error(
                        "Restore error:",
                        error
                    );

                    alert(
                        "Invalid JSON file."
                    );

                }

                finally {

                    // Allow selecting same file again

                    auditDataFileInput.value =
                        "";

                }

            };


        reader.readAsText(file);

    }


    // ============================================
    // DATA FILE MENU
    // ============================================

    function showDataFileMenu() {

        const choice =
            prompt(
                "CAISI Attend Data File\n\n" +
                "Type 1 to Backup Audit Logs\n" +
                "Type 2 to Restore Audit Logs\n\n" +
                "Enter 1 or 2:"
            );


        if (choice === "1") {

            exportAuditData();

        }

        else if (choice === "2") {

            if (auditDataFileInput) {

                auditDataFileInput.click();

            }

        }

    }


    // ============================================
    // EVENTS
    // ============================================

    function setupEvents() {


        // APPLY

        if (applyFilter) {

            applyFilter.addEventListener(
                "click",
                applyFilters
            );

        }


        // RESET

        if (clearFilter) {

            clearFilter.addEventListener(
                "click",
                resetFilters
            );

        }


        // SEARCH

        if (searchInput) {

            searchInput.addEventListener(
                "keydown",
                function (event) {

                    if (
                        event.key === "Enter"
                    ) {

                        applyFilters();

                    }

                }
            );

        }


        // VIEW DETAILS

        if (tableBody) {

            tableBody.addEventListener(
                "click",
                function (event) {

                    const button =
                        event.target.closest(
                            ".audit-view-btn"
                        );

                    if (!button) {
                        return;
                    }

                    const index =
                        Number(
                            button.dataset.index
                        );

                    openDetails(index);

                }
            );

        }


        // CLOSE MODAL

        if (closeModal) {

            closeModal.addEventListener(
                "click",
                closeDetails
            );

        }


        // MODAL OVERLAY

        if (modal) {

            const overlay =
                modal.querySelector(
                    ".audit-modal-overlay"
                );

            if (overlay) {

                overlay.addEventListener(
                    "click",
                    closeDetails
                );

            }

        }


        // ESC

        document.addEventListener(
            "keydown",
            function (event) {

                if (
                    event.key === "Escape"
                ) {

                    closeDetails();

                }

            }
        );


        // CLEAR LOGS

        if (clearLogs) {

            clearLogs.addEventListener(
                "click",
                deleteAllLogs
            );

        }


        // ========================================
        // CONNECT DATA FILE
        // ========================================

        if (connectDataFile) {

            connectDataFile.addEventListener(
                "click",
                function (event) {

                    event.preventDefault();

                    event.stopPropagation();

                    showDataFileMenu();

                }
            );

            console.log(
                "Connect Data File button connected"
            );

        }


        // ========================================
        // FILE INPUT
        // ========================================

        if (auditDataFileInput) {

            auditDataFileInput.addEventListener(
                "change",
                restoreAuditData
            );

            console.log(
                "Audit data file input connected"
            );

        }


        // ========================================
        // THEME
        // ========================================

        const themeToggle =
            document.getElementById(
                "themeToggle"
            );


        if (themeToggle) {

            themeToggle.addEventListener(
                "click",
                function () {

                    document.body.classList.toggle(
                        "dark-mode"
                    );

                    const icon =
                        themeToggle.querySelector(
                            "i"
                        );

                    if (icon) {

                        icon.classList.toggle(
                            "fa-moon"
                        );

                        icon.classList.toggle(
                            "fa-sun"
                        );

                    }

                }
            );

        }


        // ========================================
        // MOBILE MENU
        // ========================================

        const mobileMenu =
            document.querySelector(
                ".mobile-menu"
            );

        const sidebar =
            document.querySelector(
                ".sidebar"
            );


        if (
            mobileMenu &&
            sidebar
        ) {

            mobileMenu.addEventListener(
                "click",
                function () {

                    sidebar.classList.toggle(
                        "open"
                    );

                }
            );

        }

    }


    // ============================================
    // UPDATE DATE
    // ============================================

    function updateDate() {

        const element =
            document.getElementById(
                "currentDate"
            );

        if (!element) {
            return;
        }

        element.textContent =
            new Date().toLocaleDateString(
                "en-US",
                {
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }
            );

    }


    // ============================================
    // AUTO REFRESH
    // ============================================

    setInterval(
        function () {

            allEmployees =
                getEmployees();

            loadLogs();

            renderStatistics();

            applyFilters();

        },
        5000
    );


    // ============================================
    // START
    // ============================================

    allEmployees =
        getEmployees();

    loadLogs();

    renderStatistics();

    renderTable();

    setupEvents();

    updateDate();


    console.log(
        "Audit Log initialized successfully"
    );

});