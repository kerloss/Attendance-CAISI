// ============================================
// CAISI ATTEND - EMPLOYEE MANAGEMENT
// BACKUP + RESTORE + CRUD
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Employees System Started");

    // =====================================
    // STORAGE
    // =====================================

    const STORAGE_KEY = "CAISI_employees";
    const DEPARTMENT_KEY = "CAISI_departments";

    // =====================================
    // ELEMENTS
    // =====================================

    const addButton = document.getElementById("addEmployeeBtn");
    const modal = document.getElementById("employeeModal");
    const closeButton = document.getElementById("closeModal");
    const cancelButton = document.getElementById("cancelModal");
    const form = document.getElementById("employeeForm");
    const table = document.getElementById("employeesTable");

    const searchInput = document.getElementById("searchEmployee");
    const departmentFilter = document.getElementById("departmentFilter");
    const statusFilter = document.getElementById("statusFilter");
    const employeeCount = document.getElementById("employeeCount");

    // =====================================
    // CONNECT DATA FILE BUTTON
    // =====================================

    const connectDataFile =
        document.getElementById("connectDataFile");

    // =====================================
    // DEFAULT EMPLOYEES
    // =====================================

    const defaultEmployees = [
        {
            id: "1",
            code: "EMP001",
            name: "Ahmed Ali",
            department: "IT",
            position: "Software Developer",
            phone: "01012345678",
            joinDate: "2024-01-15",
            status: "Active"
        },
        {
            id: "2",
            code: "EMP002",
            name: "Mina Samir",
            department: "HR",
            position: "HR Specialist",
            phone: "01098765432",
            joinDate: "2023-08-20",
            status: "Active"
        },
        {
            id: "3",
            code: "EMP003",
            name: "John Doe",
            department: "Finance",
            position: "Accountant",
            phone: "01112345678",
            joinDate: "2022-05-10",
            status: "Active"
        },
        {
            id: "4",
            code: "EMP004",
            name: "Sarah Ahmed",
            department: "Marketing",
            position: "Marketing Specialist",
            phone: "01212345678",
            joinDate: "2024-03-01",
            status: "Inactive"
        }
    ];

    // =====================================
    // GET EMPLOYEES
    // =====================================

    function getEmployees() {

        const data =
            localStorage.getItem(STORAGE_KEY);

        if (!data) {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(defaultEmployees)
            );

            return [...defaultEmployees];
        }

        try {

            const employees = JSON.parse(data);

            return Array.isArray(employees)
                ? employees
                : [];

        } catch (error) {

            console.error(
                "Error reading employees:",
                error
            );

            return [];
        }
    }

    // =====================================
    // SAVE EMPLOYEES
    // =====================================

    function saveEmployees(employees) {

        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(employees)
        );

        console.log(
            "Employees saved:",
            employees
        );
    }

    // =====================================
    // GET DEPARTMENTS
    // =====================================

    function getDepartments() {

        try {

            const data =
                localStorage.getItem(DEPARTMENT_KEY);

            if (!data) {
                return [];
            }

            const departments =
                JSON.parse(data);

            return Array.isArray(departments)
                ? departments
                : [];

        } catch (error) {

            console.error(
                "Error reading departments:",
                error
            );

            return [];
        }
    }

    // =====================================
    // LOAD DEPARTMENTS
    // =====================================

    function loadDepartments() {

        const departments =
            getDepartments();

        const employeeDepartment =
            document.getElementById(
                "employeeDepartment"
            );

        if (employeeDepartment) {

            employeeDepartment.innerHTML = `
                <option value="">
                    Select Department
                </option>
            `;

            departments.forEach(
                function (department) {

                    if (
                        department.status &&
                        department.status !== "Active"
                    ) {
                        return;
                    }

                    const option =
                        document.createElement("option");

                    option.value =
                        department.name;

                    option.textContent =
                        department.name;

                    employeeDepartment.appendChild(
                        option
                    );
                }
            );
        }

        // =================================
        // DEPARTMENT FILTER
        // =================================

        if (departmentFilter) {

            const currentValue =
                departmentFilter.value;

            departmentFilter.innerHTML = `
                <option value="all">
                    All Departments
                </option>
            `;

            departments.forEach(
                function (department) {

                    const option =
                        document.createElement("option");

                    option.value =
                        department.name;

                    option.textContent =
                        department.name;

                    departmentFilter.appendChild(
                        option
                    );
                }
            );

            if (
                currentValue === "all" ||
                departments.some(
                    department =>
                        department.name === currentValue
                )
            ) {

                departmentFilter.value =
                    currentValue || "all";
            }
        }
    }

    // =====================================
    // GENERATE ID
    // =====================================

    function generateId() {

        return Date.now().toString();

    }

    // =====================================
    // ESCAPE HTML
    // =====================================

    function escapeHtml(value) {

        return String(value ?? "")
            .replaceAll("&", "&amp;")
            .replaceAll("<", "&lt;")
            .replaceAll(">", "&gt;")
            .replaceAll('"', "&quot;")
            .replaceAll("'", "&#039;");
    }

    // =====================================
    // RENDER EMPLOYEES
    // =====================================

    function renderEmployees() {

        let employees =
            getEmployees();

        const searchValue =
            searchInput
                ? searchInput.value
                    .toLowerCase()
                    .trim()
                : "";

        const departmentValue =
            departmentFilter
                ? departmentFilter.value
                : "all";

        const statusValue =
            statusFilter
                ? statusFilter.value
                : "all";

        // =================================
        // FILTER
        // =================================

        employees =
            employees.filter(
                function (employee) {

                    const name =
                        String(employee.name || "")
                            .toLowerCase();

                    const code =
                        String(employee.code || "")
                            .toLowerCase();

                    const position =
                        String(employee.position || "")
                            .toLowerCase();

                    const searchMatch =
                        name.includes(searchValue) ||
                        code.includes(searchValue) ||
                        position.includes(searchValue);

                    const departmentMatch =
                        departmentValue === "all" ||
                        employee.department === departmentValue;

                    const statusMatch =
                        statusValue === "all" ||
                        employee.status === statusValue;

                    return (
                        searchMatch &&
                        departmentMatch &&
                        statusMatch
                    );
                }
            );

        // =================================
        // COUNT
        // =================================

        if (employeeCount) {

            employeeCount.textContent =
                employees.length;
        }

        // =================================
        // CLEAR TABLE
        // =================================

        if (!table) {
            return;
        }

        table.innerHTML = "";

        // =================================
        // EMPTY
        // =================================

        if (employees.length === 0) {

            table.innerHTML = `
                <tr>
                    <td colspan="7">
                        <div class="empty-state">
                            <i class="fa-solid fa-users-slash"></i>

                            <h3>
                                No employees found
                            </h3>

                            <p>
                                Try changing your search.
                            </p>
                        </div>
                    </td>
                </tr>
            `;

            return;
        }

        // =================================
        // ROWS
        // =================================

        employees.forEach(
            function (employee) {

                const initials =
                    String(employee.name || "")
                        .split(" ")
                        .filter(Boolean)
                        .map(word => word[0])
                        .slice(0, 2)
                        .join("")
                        .toUpperCase();

                const row =
                    document.createElement("tr");

                row.innerHTML = `
                    <td>

                        <div class="employee-cell">

                            <div class="employee-avatar">
                                ${escapeHtml(initials)}
                            </div>

                            <div>

                                <strong>
                                    ${escapeHtml(employee.name)}
                                </strong>

                                <span>
                                    ${escapeHtml(employee.code)}
                                </span>

                            </div>

                        </div>

                    </td>

                    <td>
                        ${escapeHtml(employee.department)}
                    </td>

                    <td>
                        ${escapeHtml(employee.position)}
                    </td>

                    <td>
                        ${escapeHtml(employee.phone || "-")}
                    </td>

                    <td>
                        ${escapeHtml(employee.joinDate || "-")}
                    </td>

                    <td>

                        <span class="status ${employee.status === "Active"
                        ? "present"
                        : "absent"
                    }">

                            ${escapeHtml(employee.status)}

                        </span>

                    </td>

                    <td>

                        <div class="action-buttons">

                            <button
                                type="button"
                                class="table-action edit-btn"
                                data-action="edit"
                                data-id="${escapeHtml(employee.id)}"
                            >

                                <i class="fa-solid fa-pen"></i>

                            </button>

                            <button
                                type="button"
                                class="table-action delete-btn"
                                data-action="delete"
                                data-id="${escapeHtml(employee.id)}"
                            >

                                <i class="fa-solid fa-trash"></i>

                            </button>

                        </div>

                    </td>
                `;

                table.appendChild(row);
            }
        );
    }

    // =====================================
    // OPEN MODAL
    // =====================================

    function openModal(employee = null) {

        if (!modal || !form) {
            return;
        }

        modal.classList.add("show");
        modal.style.display = "flex";

        if (!employee) {

            const title =
                document.getElementById("modalTitle");

            if (title) {
                title.textContent = "Add Employee";
            }

            form.reset();

            const id =
                document.getElementById("employeeId");

            if (id) {
                id.value = "";
            }

            return;
        }

        const title =
            document.getElementById("modalTitle");

        if (title) {
            title.textContent = "Edit Employee";
        }

        document.getElementById("employeeId").value =
            employee.id;

        document.getElementById("employeeName").value =
            employee.name;

        document.getElementById("employeeCode").value =
            employee.code;

        document.getElementById("employeeDepartment").value =
            employee.department;

        document.getElementById("employeePosition").value =
            employee.position;

        document.getElementById("employeePhone").value =
            employee.phone || "";

        document.getElementById("employeeJoinDate").value =
            employee.joinDate || "";

        document.getElementById("employeeStatus").value =
            employee.status || "Active";
    }

    // =====================================
    // CLOSE MODAL
    // =====================================

    function closeModal() {

        if (!modal) {
            return;
        }

        console.log(
            "Closing Employee Modal"
        );

        modal.classList.remove("show");
        modal.style.display = "none";

        if (form) {
            form.reset();
        }

        const id =
            document.getElementById("employeeId");

        if (id) {
            id.value = "";
        }
    }

    // =====================================
    // ADD EMPLOYEE
    // =====================================

    if (addButton) {

        addButton.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                openModal();

            }
        );
    }

    // =====================================
    // CLOSE BUTTON
    // =====================================

    if (closeButton) {

        closeButton.addEventListener(
            "click",
            closeModal
        );
    }

    if (cancelButton) {

        cancelButton.addEventListener(
            "click",
            closeModal
        );
    }

    // =====================================
    // OUTSIDE MODAL
    // =====================================

    if (modal) {

        modal.addEventListener(
            "click",
            function (event) {

                if (event.target === modal) {
                    closeModal();
                }
            }
        );
    }

    // =====================================
    // SAVE EMPLOYEE
    // =====================================

    if (form) {

        form.addEventListener(
            "submit",
            function (event) {

                event.preventDefault();

                const id =
                    document.getElementById(
                        "employeeId"
                    ).value;

                const name =
                    document.getElementById(
                        "employeeName"
                    ).value.trim();

                const code =
                    document.getElementById(
                        "employeeCode"
                    ).value.trim();

                const department =
                    document.getElementById(
                        "employeeDepartment"
                    ).value;

                const position =
                    document.getElementById(
                        "employeePosition"
                    ).value.trim();

                const phone =
                    document.getElementById(
                        "employeePhone"
                    ).value.trim();

                const joinDate =
                    document.getElementById(
                        "employeeJoinDate"
                    ).value;

                const status =
                    document.getElementById(
                        "employeeStatus"
                    ).value;

                // =================================
                // VALIDATION
                // =================================

                if (
                    !name ||
                    !code ||
                    !department ||
                    !position
                ) {

                    alert(
                        "Please fill all required fields."
                    );

                    return;
                }

                let employees =
                    getEmployees();

                // =================================
                // EDIT
                // =================================

                if (id) {

                    const index =
                        employees.findIndex(
                            employee =>
                                String(employee.id) ===
                                String(id)
                        );

                    if (index !== -1) {

                        employees[index] = {

                            id: id,

                            name: name,

                            code: code,

                            department:
                                department,

                            position:
                                position,

                            phone:
                                phone,

                            joinDate:
                                joinDate,

                            status:
                                status
                        };
                    }

                }

                // =================================
                // ADD
                // =================================

                else {

                    employees.push({

                        id:
                            generateId(),

                        name:
                            name,

                        code:
                            code,

                        department:
                            department,

                        position:
                            position,

                        phone:
                            phone,

                        joinDate:
                            joinDate,

                        status:
                            status
                    });
                }

                // =================================
                // SAVE
                // =================================

                saveEmployees(employees);

                closeModal();

                renderEmployees();

                console.log(
                    "Employee saved successfully"
                );
            }
        );
    }

    // =====================================
    // EDIT / DELETE
    // =====================================

    if (table) {

        table.addEventListener(
            "click",
            function (event) {

                const button =
                    event.target.closest("button");

                if (!button) {
                    return;
                }

                const id =
                    button.dataset.id;

                const action =
                    button.dataset.action;

                const employees =
                    getEmployees();

                const employee =
                    employees.find(
                        employee =>
                            String(employee.id) ===
                            String(id)
                    );

                if (!employee) {
                    return;
                }

                // =================================
                // EDIT
                // =================================

                if (action === "edit") {

                    openModal(employee);

                    return;
                }

                // =================================
                // DELETE
                // =================================

                if (action === "delete") {

                    const confirmed =
                        confirm(
                            `Are you sure you want to delete ${employee.name}?`
                        );

                    if (!confirmed) {
                        return;
                    }

                    const updatedEmployees =
                        employees.filter(
                            employee =>
                                String(employee.id) !==
                                String(id)
                        );

                    saveEmployees(
                        updatedEmployees
                    );

                    renderEmployees();

                    console.log(
                        "Employee deleted:",
                        employee.name
                    );
                }
            }
        );
    }

    // =====================================
    // SEARCH
    // =====================================

    if (searchInput) {

        searchInput.addEventListener(
            "input",
            renderEmployees
        );
    }

    // =====================================
    // DEPARTMENT FILTER
    // =====================================

    if (departmentFilter) {

        departmentFilter.addEventListener(
            "change",
            renderEmployees
        );
    }

    // =====================================
    // STATUS FILTER
    // =====================================

    if (statusFilter) {

        statusFilter.addEventListener(
            "change",
            renderEmployees
        );
    }

    // ============================================
    // BACKUP EMPLOYEES
    // ============================================

    function backupEmployees() {

        const employees =
            getEmployees();

        if (employees.length === 0) {

            alert(
                "There is no employee data to backup."
            );

            return;
        }

        const backupData = {

            app:
                "CAISI Attend",

            type:
                "Employees Backup",

            version:
                "1.0",

            createdAt:
                new Date().toISOString(),

            storageKey:
                STORAGE_KEY,

            employees:
                employees
        };

        const json =
            JSON.stringify(
                backupData,
                null,
                4
            );

        const blob =
            new Blob(
                [json],
                {
                    type: "application/json"
                }
            );

        const url =
            URL.createObjectURL(blob);

        const link =
            document.createElement("a");

        const date =
            new Date()
                .toISOString()
                .slice(0, 10);

        link.href = url;

        link.download =
            `CAISI_Employees_Backup_${date}.json`;

        document.body.appendChild(link);

        link.click();

        document.body.removeChild(link);

        URL.revokeObjectURL(url);

        console.log(
            "Employees backup created"
        );

        alert(
            `${employees.length} employee(s) backed up successfully.`
        );
    }

    // ============================================
    // RESTORE EMPLOYEES
    // ============================================

    function restoreEmployees() {

        const input =
            document.createElement("input");

        input.type = "file";

        input.accept =
            ".json,application/json";

        input.style.display = "none";

        document.body.appendChild(input);

        input.addEventListener(
            "change",
            function () {

                const file =
                    input.files[0];

                if (!file) {

                    document.body.removeChild(input);

                    return;
                }

                const reader =
                    new FileReader();

                reader.onload =
                    function (event) {

                        try {

                            const backupData =
                                JSON.parse(
                                    event.target.result
                                );

                            // =================================
                            // GET EMPLOYEES FROM BACKUP
                            // =================================

                            let restoredEmployees = null;

                            if (
                                Array.isArray(
                                    backupData
                                )
                            ) {

                                restoredEmployees =
                                    backupData;

                            }

                            else if (
                                Array.isArray(
                                    backupData.employees
                                )
                            ) {

                                restoredEmployees =
                                    backupData.employees;

                            }

                            if (
                                !restoredEmployees ||
                                restoredEmployees.length === 0
                            ) {

                                alert(
                                    "Invalid backup file or no employees found."
                                );

                                return;
                            }

                            // =================================
                            // BASIC VALIDATION
                            // =================================

                            const validEmployees =
                                restoredEmployees.filter(
                                    employee => {

                                        return (
                                            employee &&
                                            employee.name &&
                                            employee.code
                                        );
                                    }
                                );

                            if (
                                validEmployees.length === 0
                            ) {

                                alert(
                                    "The backup file does not contain valid employee records."
                                );

                                return;
                            }

                            // =================================
                            // CONFIRM RESTORE
                            // =================================

                            const confirmed =
                                confirm(
                                    `The backup contains ${validEmployees.length} employee(s).\n\n` +
                                    `Restore them and replace the current employee data?`
                                );

                            if (!confirmed) {
                                return;
                            }

                            // =================================
                            // SAVE
                            // =================================

                            saveEmployees(
                                validEmployees
                            );

                            // =================================
                            // REFRESH
                            // =================================

                            loadDepartments();

                            renderEmployees();

                            alert(
                                `${validEmployees.length} employee(s) restored successfully.`
                            );

                            console.log(
                                "Employees restored:",
                                validEmployees
                            );

                        }

                        catch (error) {

                            console.error(
                                "Restore error:",
                                error
                            );

                            alert(
                                "Failed to restore the backup file.\n\nPlease select a valid CAISI Employees backup."
                            );

                        }

                        finally {

                            if (
                                document.body.contains(input)
                            ) {

                                document.body.removeChild(
                                    input
                                );
                            }
                        }
                    };

                reader.onerror =
                    function () {

                        alert(
                            "Unable to read the backup file."
                        );

                        if (
                            document.body.contains(input)
                        ) {

                            document.body.removeChild(
                                input
                            );
                        }
                    };

                reader.readAsText(file);
            }
        );

        input.click();
    }

    // ============================================
    // CONNECT DATA FILE
    // ============================================

    if (connectDataFile) {

        connectDataFile.addEventListener(
            "click",
            function (event) {

                event.preventDefault();

                console.log(
                    "Connect Data File clicked"
                );

                // =================================
                // MENU
                // =================================

                const choice =
                    prompt(
                        "CAISI Employee Data\n\n" +
                        "1 - Backup Employees\n" +
                        "2 - Restore Employees\n\n" +
                        "Enter 1 or 2:"
                    );

                if (choice === "1") {

                    backupEmployees();

                }

                else if (choice === "2") {

                    restoreEmployees();

                }

                else if (
                    choice !== null
                ) {

                    alert(
                        "Please enter 1 for Backup or 2 for Restore."
                    );
                }
            }
        );

    } else {

        console.error(
            "Connect Data File button was not found."
        );
    }

    // =====================================
    // INITIAL LOAD
    // =====================================

    loadDepartments();

    renderEmployees();

    console.log(
        "Employees page initialized successfully"
    );

});