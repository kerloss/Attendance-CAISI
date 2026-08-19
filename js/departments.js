// ============================================
// CAISI ATTEND - DEPARTMENT MANAGEMENT
// ============================================

document.addEventListener(
    "DOMContentLoaded",
    function () {

        console.log(
            "Departments System Started"
        );


        // =====================================
        // STORAGE KEYS
        // =====================================

        const DEPARTMENT_KEY =
            "CAISI_departments";

        const EMPLOYEE_KEY =
            "CAISI_employees";

        const ATTENDANCE_KEY =
            "CAISI_attendance";

        const AUDIT_KEY =
            "CAISI_audit_logs";

        const SETTINGS_KEY =
            "CAISI_settings";

        const LOCAL_BACKUP_KEY =
            "CAISI_local_backup";


        // =====================================
        // ELEMENTS
        // =====================================

        const addButton =
            document.getElementById(
                "addDepartmentBtn"
            );

        const modal =
            document.getElementById(
                "departmentModal"
            );

        const closeButton =
            document.getElementById(
                "closeDepartmentModal"
            );

        const cancelButton =
            document.getElementById(
                "cancelDepartmentModal"
            );

        const form =
            document.getElementById(
                "departmentForm"
            );

        const table =
            document.getElementById(
                "departmentsTable"
            );

        const searchInput =
            document.getElementById(
                "searchDepartment"
            );


        // =====================================
        // DATA FILE BUTTON
        // =====================================

        const connectDataFile =
            document.getElementById(
                "connectDataFile"
            );


        // =====================================
        // STATISTICS
        // =====================================

        const totalDepartments =
            document.getElementById(
                "totalDepartments"
            );

        const activeDepartments =
            document.getElementById(
                "activeDepartments"
            );

        const inactiveDepartments =
            document.getElementById(
                "inactiveDepartments"
            );

        const totalEmployees =
            document.getElementById(
                "totalDepartmentEmployees"
            );

        const departmentCount =
            document.getElementById(
                "departmentCount"
            );


        // =====================================
        // DEFAULT DEPARTMENTS
        // =====================================

        const defaultDepartments = [

            {
                id: "dep-1",
                name: "IT",
                code: "IT",
                description:
                    "Information Technology Department",
                status: "Active"
            },

            {
                id: "dep-2",
                name: "HR",
                code: "HR",
                description:
                    "Human Resources Department",
                status: "Active"
            },

            {
                id: "dep-3",
                name: "Finance",
                code: "FIN",
                description:
                    "Finance and Accounting Department",
                status: "Active"
            },

            {
                id: "dep-4",
                name: "Marketing",
                code: "MKT",
                description:
                    "Marketing Department",
                status: "Active"
            }

        ];


        // =====================================
        // GET DEPARTMENTS
        // =====================================

        function getDepartments() {

            const data =
                localStorage.getItem(
                    DEPARTMENT_KEY
                );


            if (!data) {

                localStorage.setItem(
                    DEPARTMENT_KEY,
                    JSON.stringify(
                        defaultDepartments
                    )
                );


                return [
                    ...defaultDepartments
                ];

            }


            try {

                const departments =
                    JSON.parse(data);


                return Array.isArray(
                    departments
                )
                    ? departments
                    : [];

            }

            catch (error) {

                console.error(
                    "Error reading departments:",
                    error
                );

                return [];

            }

        }


        // =====================================
        // SAVE DEPARTMENTS
        // =====================================

        function saveDepartments(
            departments
        ) {

            localStorage.setItem(

                DEPARTMENT_KEY,

                JSON.stringify(
                    departments
                )

            );

        }


        // =====================================
        // GET EMPLOYEES
        // =====================================

        function getEmployees() {

            try {

                const data =
                    localStorage.getItem(
                        EMPLOYEE_KEY
                    );


                if (!data) {

                    return [];

                }


                const employees =
                    JSON.parse(data);


                return Array.isArray(
                    employees
                )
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


        // =====================================
        // GET ATTENDANCE
        // =====================================

        function getAttendance() {

            try {

                const data =
                    localStorage.getItem(
                        ATTENDANCE_KEY
                    );


                if (!data) {

                    return [];

                }


                const attendance =
                    JSON.parse(data);


                return Array.isArray(
                    attendance
                )
                    ? attendance
                    : [];

            }

            catch (error) {

                console.error(
                    "Error reading attendance:",
                    error
                );

                return [];

            }

        }


        // =====================================
        // GET AUDIT LOGS
        // =====================================

        function getAuditLogs() {

            try {

                const data =
                    localStorage.getItem(
                        AUDIT_KEY
                    );


                if (!data) {

                    return [];

                }


                const logs =
                    JSON.parse(data);


                return Array.isArray(
                    logs
                )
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


        // =====================================
        // GET SETTINGS
        // =====================================

        function getSettings() {

            try {

                const data =
                    localStorage.getItem(
                        SETTINGS_KEY
                    );


                if (!data) {

                    return {

                        workStartTime:
                            "09:00",

                        workEndTime:
                            "17:00",

                        gracePeriod:
                            15

                    };

                }


                return JSON.parse(data);

            }

            catch (error) {

                console.error(
                    "Error reading settings:",
                    error
                );


                return {

                    workStartTime:
                        "09:00",

                    workEndTime:
                        "17:00",

                    gracePeriod:
                        15

                };

            }

        }


        // =====================================
        // GET ALL CURRENT DATA
        // =====================================

        function getAllCurrentData() {

            return {

                employees:
                    getEmployees(),

                attendance:
                    getAttendance(),

                auditLogs:
                    getAuditLogs(),

                departments:
                    getDepartments(),

                settings:
                    getSettings()

            };

        }


        // =====================================
        // SAVE ALL DATA LOCALLY
        // =====================================

        function saveAllDataLocally(
            data
        ) {

            localStorage.setItem(

                EMPLOYEE_KEY,

                JSON.stringify(
                    Array.isArray(
                        data.employees
                    )
                        ? data.employees
                        : []

                )

            );


            localStorage.setItem(

                ATTENDANCE_KEY,

                JSON.stringify(
                    Array.isArray(
                        data.attendance
                    )
                        ? data.attendance
                        : []

                )

            );


            localStorage.setItem(

                AUDIT_KEY,

                JSON.stringify(
                    Array.isArray(
                        data.auditLogs
                    )
                        ? data.auditLogs
                        : []

                )

            );


            localStorage.setItem(

                DEPARTMENT_KEY,

                JSON.stringify(
                    Array.isArray(
                        data.departments
                    )
                        ? data.departments
                        : []

                )

            );


            if (data.settings) {

                localStorage.setItem(

                    SETTINGS_KEY,

                    JSON.stringify(
                        data.settings
                    )

                );

            }

        }


        // =====================================
        // BACKUP
        // =====================================

        async function backupData() {

            const data =
                getAllCurrentData();


            // -------------------------------
            // ALWAYS SAVE LOCAL BACKUP
            // -------------------------------

            localStorage.setItem(

                LOCAL_BACKUP_KEY,

                JSON.stringify(
                    data
                )

            );


            // -------------------------------
            // CHECK STORAGE
            // -------------------------------

            if (
                typeof ATTENDIFY_STORAGE ===
                "undefined"
            ) {

                alert(
                    "Backup saved locally."
                );

                return;

            }


            try {

                const success =
                    await ATTENDIFY_STORAGE.saveData(
                        data
                    );


                if (success) {

                    showNotification(
                        "Backup completed successfully."
                    );

                }

                else {

                    showNotification(
                        "Backup saved locally."
                    );

                }

            }

            catch (error) {

                console.error(
                    "Backup error:",
                    error
                );


                showNotification(
                    "Backup saved locally."
                );

            }

        }


        // =====================================
        // RESTORE
        // =====================================

        async function restoreData() {

            let data = null;


            // -------------------------------
            // TRY FILE FIRST
            // -------------------------------

            if (
                typeof ATTENDIFY_STORAGE !==
                "undefined"
            ) {

                try {

                    data =
                        await ATTENDIFY_STORAGE.getData();

                }

                catch (error) {

                    console.error(
                        "Error reading data file:",
                        error
                    );

                }

            }


            // -------------------------------
            // IF FILE HAS NO DEPARTMENTS
            // USE LOCAL BACKUP
            // -------------------------------

            if (
                !data ||
                !Array.isArray(
                    data.departments
                )
            ) {

                try {

                    const localBackup =
                        localStorage.getItem(
                            LOCAL_BACKUP_KEY
                        );


                    if (localBackup) {

                        data =
                            JSON.parse(
                                localBackup
                            );

                    }

                }

                catch (error) {

                    console.error(
                        "Local restore error:",
                        error
                    );

                }

            }


            // -------------------------------
            // NO BACKUP
            // -------------------------------

            if (!data) {

                alert(
                    "No backup data found."
                );

                return;

            }


            // -------------------------------
            // CONFIRM
            // -------------------------------

            const confirmed =
                confirm(

                    "Restore backup?\n\n" +

                    "Current data will be replaced with the backup data."

                );


            if (!confirmed) {

                return;

            }


            // -------------------------------
            // SAVE TO LOCAL STORAGE
            // -------------------------------

            saveAllDataLocally(
                data
            );


            // -------------------------------
            // REFRESH PAGE DATA
            // -------------------------------

            renderStatistics();

            renderDepartments();


            // -------------------------------
            // TRY SAVE RESTORED DATA TO FILE
            // -------------------------------

            if (
                typeof ATTENDIFY_STORAGE !==
                "undefined"
            ) {

                try {

                    await ATTENDIFY_STORAGE.saveData(
                        data
                    );

                }

                catch (error) {

                    console.error(
                        "Error writing restored data:",
                        error
                    );

                }

            }


            showNotification(
                "Restore completed successfully."
            );

        }


        // =====================================
        // DATA FILE MENU
        // =====================================

        async function openDataFileMenu() {

            const choice =
                prompt(

                    "CAISI Attend Data File\n\n" +

                    "1 - Backup\n" +

                    "2 - Restore\n\n" +

                    "Enter number:"

                );


            // CANCEL

            if (
                choice === null
            ) {

                return;

            }


            const option =
                String(
                    choice
                ).trim();


            // BACKUP

            if (
                option === "1"
            ) {

                await backupData();

                return;

            }


            // RESTORE

            if (
                option === "2"
            ) {

                await restoreData();

                return;

            }


            alert(
                "Invalid choice.\n\nPlease enter 1 for Backup or 2 for Restore."
            );

        }


        // =====================================
        // DATA FILE BUTTON EVENT
        // =====================================

        if (connectDataFile) {

            connectDataFile.addEventListener(

                "click",

                openDataFileMenu

            );

        }


        // =====================================
        // GENERATE ID
        // =====================================

        function generateId() {

            return (
                "dep-" +
                Date.now()
            );

        }


        // =====================================
        // ESCAPE HTML
        // =====================================

        function escapeHtml(value) {

            return String(
                value ?? ""
            )

                .replaceAll(
                    "&",
                    "&amp;"
                )

                .replaceAll(
                    "<",
                    "&lt;"
                )

                .replaceAll(
                    ">",
                    "&gt;"
                )

                .replaceAll(
                    '"',
                    "&quot;"
                )

                .replaceAll(
                    "'",
                    "&#039;"
                );

        }


        // =====================================
        // GET EMPLOYEE COUNT
        // =====================================

        function getEmployeeCount(
            departmentName
        ) {

            const employees =
                getEmployees();


            return employees.filter(

                function (employee) {

                    return (
                        employee.department ===
                        departmentName
                    );

                }

            ).length;

        }


        // =====================================
        // GET INITIALS
        // =====================================

        function getInitials(
            name
        ) {

            if (!name) {

                return "??";

            }


            return String(name)

                .trim()

                .split(/\s+/)

                .map(
                    word =>
                        word[0]
                )

                .slice(0, 2)

                .join("")

                .toUpperCase();

        }


        // =====================================
        // RENDER STATISTICS
        // =====================================

        function renderStatistics() {

            const departments =
                getDepartments();


            const employees =
                getEmployees();


            const active =
                departments.filter(

                    function (department) {

                        return (
                            department.status ===
                            "Active"
                        );

                    }

                ).length;


            const inactive =
                departments.filter(

                    function (department) {

                        return (
                            department.status ===
                            "Inactive"
                        );

                    }

                ).length;


            if (totalDepartments) {

                totalDepartments.textContent =
                    departments.length;

            }


            if (activeDepartments) {

                activeDepartments.textContent =
                    active;

            }


            if (inactiveDepartments) {

                inactiveDepartments.textContent =
                    inactive;

            }


            if (totalEmployees) {

                totalEmployees.textContent =
                    employees.length;

            }

        }


        // =====================================
        // RENDER TABLE
        // =====================================

        function renderDepartments() {

            let departments =
                getDepartments();


            const search =
                searchInput
                    ? searchInput.value
                        .trim()
                        .toLowerCase()
                    : "";


            // FILTER

            if (search) {

                departments =
                    departments.filter(

                        function (department) {

                            return (

                                String(
                                    department.name ||
                                    ""
                                )
                                    .toLowerCase()
                                    .includes(search)

                                ||

                                String(
                                    department.code ||
                                    ""
                                )
                                    .toLowerCase()
                                    .includes(search)

                                ||

                                String(
                                    department.description ||
                                    ""
                                )
                                    .toLowerCase()
                                    .includes(search)

                            );

                        }

                    );

            }


            // COUNT

            if (departmentCount) {

                departmentCount.textContent =
                    departments.length;

            }


            // CLEAR

            if (!table) {

                return;

            }


            table.innerHTML = "";


            // EMPTY

            if (
                departments.length === 0
            ) {

                table.innerHTML = `

                    <tr>

                        <td colspan="6">

                            <div class="empty-state">

                                <i class="fa-solid fa-building-circle-xmark"></i>

                                <h3>
                                    No departments found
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


            // ROWS

            departments.forEach(

                function (department) {

                    const employeeCount =
                        getEmployeeCount(
                            department.name
                        );


                    const row =
                        document.createElement(
                            "tr"
                        );


                    row.innerHTML = `

                        <td>

                            <div class="employee-cell">

                                <div class="employee-avatar">

                                    ${getInitials(
                        department.name
                    )}

                                </div>

                                <div>

                                    <strong>

                                        ${escapeHtml(
                        department.name
                    )}

                                    </strong>

                                    <span>
                                        Department
                                    </span>

                                </div>

                            </div>

                        </td>


                        <td>

                            <strong>

                                ${escapeHtml(
                        department.code
                    )}

                            </strong>

                        </td>


                        <td>

                            <span>

                                ${employeeCount}

                            </span>

                        </td>


                        <td>

                            ${escapeHtml(
                        department.description ||
                        "-"
                    )}

                        </td>


                        <td>

                            <span class="status ${department.status ===
                            "Active"
                            ? "present"
                            : "absent"
                        }">

                                ${escapeHtml(
                            department.status
                        )}

                            </span>

                        </td>


                        <td>

                            <div class="action-buttons">

                                <button
                                    type="button"
                                    class="table-action edit-department"
                                    data-id="${department.id}"
                                    title="Edit">

                                    <i class="fa-solid fa-pen"></i>

                                </button>


                                <button
                                    type="button"
                                    class="table-action delete-department"
                                    data-id="${department.id}"
                                    title="Delete">

                                    <i class="fa-solid fa-trash"></i>

                                </button>

                            </div>

                        </td>

                    `;


                    table.appendChild(
                        row
                    );

                }

            );

        }


        // =====================================
        // OPEN MODAL
        // =====================================

        function openModal(
            department = null
        ) {

            if (!modal || !form) {

                return;

            }


            modal.classList.add(
                "show"
            );


            modal.style.display =
                "flex";


            // ADD

            if (!department) {

                document.getElementById(
                    "departmentModalTitle"
                ).textContent =
                    "Add Department";


                form.reset();


                document.getElementById(
                    "departmentId"
                ).value = "";


                document.getElementById(
                    "departmentStatus"
                ).value =
                    "Active";


                return;

            }


            // EDIT

            document.getElementById(
                "departmentModalTitle"
            ).textContent =
                "Edit Department";


            document.getElementById(
                "departmentId"
            ).value =
                department.id;


            document.getElementById(
                "departmentName"
            ).value =
                department.name;


            document.getElementById(
                "departmentCode"
            ).value =
                department.code;


            document.getElementById(
                "departmentDescription"
            ).value =
                department.description || "";


            document.getElementById(
                "departmentStatus"
            ).value =
                department.status || "Active";

        }


        // =====================================
        // CLOSE MODAL
        // =====================================

        function closeModal() {

            if (!modal || !form) {

                return;

            }


            modal.classList.remove(
                "show"
            );


            modal.style.display =
                "none";


            form.reset();


            document.getElementById(
                "departmentId"
            ).value = "";

        }


        // =====================================
        // ADD BUTTON
        // =====================================

        if (addButton) {

            addButton.addEventListener(

                "click",

                function () {

                    openModal();

                }

            );

        }


        // =====================================
        // CLOSE BUTTONS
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
        // CLICK OUTSIDE
        // =====================================

        if (modal) {

            modal.addEventListener(

                "click",

                function (event) {

                    if (
                        event.target ===
                        modal
                    ) {

                        closeModal();

                    }

                }

            );

        }


        // =====================================
        // SAVE DEPARTMENT
        // =====================================

        if (form) {

            form.addEventListener(

                "submit",

                async function (event) {

                    event.preventDefault();


                    const id =
                        document.getElementById(
                            "departmentId"
                        ).value;


                    const name =
                        document.getElementById(
                            "departmentName"
                        ).value
                            .trim();


                    const code =
                        document.getElementById(
                            "departmentCode"
                        ).value
                            .trim()
                            .toUpperCase();


                    const description =
                        document.getElementById(
                            "departmentDescription"
                        ).value
                            .trim();


                    const status =
                        document.getElementById(
                            "departmentStatus"
                        ).value;


                    // VALIDATION

                    if (
                        !name ||
                        !code
                    ) {

                        alert(
                            "Please fill all required fields."
                        );

                        return;

                    }


                    const departments =
                        getDepartments();


                    // DUPLICATE NAME

                    const duplicateName =
                        departments.some(

                            function (
                                department
                            ) {

                                return (

                                    department.name
                                        .toLowerCase() ===
                                    name.toLowerCase()

                                    &&

                                    department.id !==
                                    id

                                );

                            }

                        );


                    if (duplicateName) {

                        alert(
                            "A department with this name already exists."
                        );

                        return;

                    }


                    // DUPLICATE CODE

                    const duplicateCode =
                        departments.some(

                            function (
                                department
                            ) {

                                return (

                                    department.code
                                        .toLowerCase() ===
                                    code.toLowerCase()

                                    &&

                                    department.id !==
                                    id

                                );

                            }

                        );


                    if (duplicateCode) {

                        alert(
                            "A department with this code already exists."
                        );

                        return;

                    }


                    // EDIT

                    if (id) {

                        const index =
                            departments.findIndex(

                                function (
                                    department
                                ) {

                                    return (
                                        department.id ===
                                        id
                                    );

                                }

                            );


                        if (index !== -1) {

                            const oldName =
                                departments[index]
                                    .name;


                            departments[index] = {

                                id:
                                    id,

                                name:
                                    name,

                                code:
                                    code,

                                description:
                                    description,

                                status:
                                    status

                            };


                            if (
                                oldName !==
                                name
                            ) {

                                updateEmployeeDepartments(

                                    oldName,

                                    name

                                );

                            }

                        }

                    }


                    // ADD

                    else {

                        departments.push({

                            id:
                                generateId(),

                            name:
                                name,

                            code:
                                code,

                            description:
                                description,

                            status:
                                status

                        });

                    }


                    saveDepartments(
                        departments
                    );


                    // -------------------------
                    // UPDATE LOCAL BACKUP
                    // -------------------------

                    const allData =
                        getAllCurrentData();


                    localStorage.setItem(

                        LOCAL_BACKUP_KEY,

                        JSON.stringify(
                            allData
                        )

                    );


                    // -------------------------
                    // SAVE TO CONNECTED FILE
                    // -------------------------

                    if (
                        typeof ATTENDIFY_STORAGE !==
                        "undefined"
                    ) {

                        try {

                            await ATTENDIFY_STORAGE.saveData(
                                allData
                            );

                        }

                        catch (error) {

                            console.error(
                                "Error saving department to file:",
                                error
                            );

                        }

                    }


                    closeModal();


                    renderStatistics();

                    renderDepartments();


                    showNotification(
                        "Department saved successfully."
                    );

                }

            );

        }


        // =====================================
        // UPDATE EMPLOYEE DEPARTMENT
        // =====================================

        function updateEmployeeDepartments(
            oldName,
            newName
        ) {

            const employees =
                getEmployees();


            let changed = false;


            employees.forEach(

                function (employee) {

                    if (
                        employee.department ===
                        oldName
                    ) {

                        employee.department =
                            newName;

                        changed = true;

                    }

                }

            );


            if (changed) {

                localStorage.setItem(

                    EMPLOYEE_KEY,

                    JSON.stringify(
                        employees
                    )

                );

            }

        }


        // =====================================
        // TABLE ACTIONS
        // =====================================

        if (table) {

            table.addEventListener(

                "click",

                function (event) {

                    const button =
                        event.target.closest(
                            "button"
                        );


                    if (!button) {

                        return;

                    }


                    const id =
                        button.dataset.id;


                    const departments =
                        getDepartments();


                    const department =
                        departments.find(

                            function (item) {

                                return (
                                    item.id ===
                                    id
                                );

                            }

                        );


                    if (!department) {

                        return;

                    }


                    // EDIT

                    if (
                        button.classList.contains(
                            "edit-department"
                        )
                    ) {

                        openModal(
                            department
                        );

                        return;

                    }


                    // DELETE

                    if (
                        button.classList.contains(
                            "delete-department"
                        )
                    ) {

                        deleteDepartment(
                            department
                        );

                    }

                }

            );

        }


        // =====================================
        // DELETE DEPARTMENT
        // =====================================

        async function deleteDepartment(
            department
        ) {

            const employeeCount =
                getEmployeeCount(
                    department.name
                );


            if (
                employeeCount > 0
            ) {

                alert(

                    `Cannot delete "${department.name}".\n\n` +

                    `This department has ${employeeCount} employee(s).\n\n` +

                    `Please reassign these employees to another department first.`

                );

                return;

            }


            const confirmed =
                confirm(

                    `Are you sure you want to delete "${department.name}"?`

                );


            if (!confirmed) {

                return;

            }


            const departments =
                getDepartments();


            const updated =
                departments.filter(

                    function (item) {

                        return (
                            item.id !==
                            department.id
                        );

                    }

                );


            saveDepartments(
                updated
            );


            // -------------------------------
            // UPDATE BACKUP
            // -------------------------------

            const allData =
                getAllCurrentData();


            localStorage.setItem(

                LOCAL_BACKUP_KEY,

                JSON.stringify(
                    allData
                )

            );


            // -------------------------------
            // UPDATE FILE
            // -------------------------------

            if (
                typeof ATTENDIFY_STORAGE !==
                "undefined"
            ) {

                try {

                    await ATTENDIFY_STORAGE.saveData(
                        allData
                    );

                }

                catch (error) {

                    console.error(
                        "Error saving deleted department:",
                        error
                    );

                }

            }


            renderStatistics();

            renderDepartments();


            showNotification(
                "Department deleted successfully."
            );

        }


        // =====================================
        // SEARCH
        // =====================================

        if (searchInput) {

            searchInput.addEventListener(

                "input",

                renderDepartments

            );

        }


        // =====================================
        // UPDATE DATE
        // =====================================

        function updateDate() {

            const element =
                document.getElementById(
                    "currentDate"
                );


            if (!element) {

                return;

            }


            const now =
                new Date();


            element.textContent =
                now.toLocaleDateString(

                    "en-US",

                    {

                        weekday:
                            "short",

                        month:
                            "short",

                        day:
                            "numeric",

                        year:
                            "numeric"

                    }

                );

        }


        // =====================================
        // NOTIFICATION
        // =====================================

        function showNotification(
            message
        ) {

            const notification =
                document.createElement(
                    "div"
                );


            notification.className =
                "attendance-notification";


            notification.innerHTML = `

                <i class="fa-solid fa-circle-check"></i>

                <span>
                    ${escapeHtml(message)}
                </span>

            `;


            document.body.appendChild(
                notification
            );


            setTimeout(

                function () {

                    notification.classList.add(
                        "hide"
                    );


                    setTimeout(

                        function () {

                            notification.remove();

                        },

                        300

                    );

                },

                2500

            );

        }


        // =====================================
        // INITIALIZE
        // =====================================

        function initialize() {

            getDepartments();

            renderStatistics();

            renderDepartments();

            updateDate();

        }


        // =====================================
        // START
        // =====================================

        initialize();

    }
);