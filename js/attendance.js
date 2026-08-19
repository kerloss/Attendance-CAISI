// ============================================
// CAISI ATTEND - ATTENDANCE SYSTEM
// BACKUP + RESTORE INCLUDED
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Attendance System Started");


    // =====================================
    // STORAGE KEYS
    // =====================================

    const EMPLOYEE_KEY = "CAISI_employees";
    const ATTENDANCE_KEY = "CAISI_attendance";
    const AUDIT_KEY = "CAISI_audit_logs";
    const SETTINGS_KEY = "CAISI_settings";


    // =====================================
    // ELEMENTS
    // =====================================

    const attendanceDate = document.getElementById("attendanceDate");

    const attendanceSearch = document.getElementById("attendanceSearch");

    const todayButton = document.getElementById("todayButton");

    const attendanceTable = document.getElementById("attendanceTable");


    // =====================================
    // ATTENDANCE MODAL
    // =====================================

    const attendanceModal =
        document.getElementById("attendanceModal");

    const closeAttendanceModal =
        document.getElementById("closeAttendanceModal");

    const cancelAttendance =
        document.getElementById("cancelAttendance");

    const confirmAttendance =
        document.getElementById("confirmAttendance");

    const attendanceModalTitle =
        document.getElementById("attendanceModalTitle");

    const attendanceModalEmployee =
        document.getElementById("attendanceModalEmployee");

    const attendanceModalTime =
        document.getElementById("attendanceModalTime");

    const attendanceConfirmText =
        document.getElementById("attendanceConfirmText");


    // =====================================
    // STATISTICS
    // =====================================

    const attendanceTotal =
        document.getElementById("attendanceTotal");

    const attendancePresent =
        document.getElementById("attendancePresent");

    const attendanceLate =
        document.getElementById("attendanceLate");

    const attendanceAbsent =
        document.getElementById("attendanceAbsent");

    const attendanceSummary =
        document.getElementById("attendanceSummary");

    const selectedDateText =
        document.getElementById("selectedDateText");


    // =====================================
    // EDIT ATTENDANCE MODAL
    // =====================================

    const editAttendanceModal =
        document.getElementById("editAttendanceModal");

    const closeEditAttendanceModal =
        document.getElementById("closeEditAttendanceModal");

    const cancelEditAttendance =
        document.getElementById("cancelEditAttendance");

    const saveEditAttendance =
        document.getElementById("saveEditAttendance");

    const editEmployeeName =
        document.getElementById("editEmployeeName");

    const editAttendanceDate =
        document.getElementById("editAttendanceDate");

    const editCheckIn =
        document.getElementById("editCheckIn");

    const editCheckOut =
        document.getElementById("editCheckOut");

    const editAttendanceReason =
        document.getElementById("editAttendanceReason");


    // =====================================
    // STATE
    // =====================================

    let selectedEmployee = null;
    let selectedAction = null;
    let selectedAttendanceRecord = null;


    // =====================================
    // DEFAULT WORK SETTINGS
    // =====================================

    const defaultWorkSettings = {

        workStartTime: "09:00",
        workEndTime: "17:00",
        gracePeriod: 15

    };


    // =====================================
    // GET WORK SETTINGS
    // =====================================

    function getWorkSettings() {

        try {

            const saved =
                localStorage.getItem(
                    SETTINGS_KEY
                );


            if (!saved) {

                return {
                    ...defaultWorkSettings
                };

            }


            const settings =
                JSON.parse(saved);


            let gracePeriod =
                Number(settings.gracePeriod);


            if (
                !Number.isFinite(gracePeriod) ||
                gracePeriod < 0
            ) {

                gracePeriod =
                    defaultWorkSettings.gracePeriod;

            }


            return {

                workStartTime:
                    settings.workStartTime ||
                    defaultWorkSettings.workStartTime,

                workEndTime:
                    settings.workEndTime ||
                    defaultWorkSettings.workEndTime,

                gracePeriod:
                    gracePeriod

            };

        }

        catch (error) {

            console.error(
                "Error loading work settings:",
                error
            );


            return {
                ...defaultWorkSettings
            };

        }

    }


    // =====================================
    // GET TODAY
    // =====================================

    function getToday() {

        const now = new Date();

        const year =
            now.getFullYear();

        const month =
            String(
                now.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                now.getDate()
            ).padStart(2, "0");


        return `${year}-${month}-${day}`;

    }


    // =====================================
    // FORMAT DATE
    // =====================================

    function formatDate(dateString) {

        if (!dateString) {

            return "";

        }


        const date =
            new Date(
                dateString + "T00:00:00"
            );


        return date.toLocaleDateString(

            "en-US",

            {
                weekday: "long",
                month: "long",
                day: "numeric",
                year: "numeric"
            }

        );

    }


    // =====================================
    // GET EMPLOYEES
    // =====================================

    function getEmployees() {

        const data =
            localStorage.getItem(
                EMPLOYEE_KEY
            );


        if (!data) {

            return [];

        }


        try {

            const parsed =
                JSON.parse(data);


            return Array.isArray(parsed)
                ? parsed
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

        const data =
            localStorage.getItem(
                ATTENDANCE_KEY
            );


        if (!data) {

            return [];

        }


        try {

            const parsed =
                JSON.parse(data);


            return Array.isArray(parsed)
                ? parsed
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

        const data =
            localStorage.getItem(
                AUDIT_KEY
            );


        if (!data) {

            return [];

        }


        try {

            const parsed =
                JSON.parse(data);


            return Array.isArray(parsed)
                ? parsed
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
    // SAVE ALL DATA
    // =====================================

    async function saveAllDataToFile() {

        if (
            typeof ATTENDIFY_STORAGE ===
            "undefined"
        ) {

            console.warn(
                "storage.js is not loaded."
            );

            return false;

        }


        const data = {

            employees:
                getEmployees(),

            attendance:
                getAttendance(),

            auditLogs:
                getAuditLogs(),

            settings:
                getWorkSettings()

        };


        return await ATTENDIFY_STORAGE.saveData(
            data
        );

    }


    // =====================================
    // SAVE ATTENDANCE
    // =====================================

    async function saveAttendance(records) {

        localStorage.setItem(

            ATTENDANCE_KEY,

            JSON.stringify(records)

        );


        await saveAllDataToFile();

    }


    // =====================================
    // SAVE AUDIT LOGS
    // =====================================

    async function saveAuditLogs(logs) {

        localStorage.setItem(

            AUDIT_KEY,

            JSON.stringify(logs)

        );


        await saveAllDataToFile();

    }

    // =====================================
    // BACKUP / RESTORE BUTTON
    // =====================================

    async function handleDataFileButton() {

        const choice = prompt(

            "CAISI Data Management\n\n" +

            "1 - Backup\n" +

            "2 - Restore\n" +

            "3 - Cancel\n\n" +

            "Enter your choice:"

        );


        // =================================
        // CANCEL
        // =================================

        if (
            choice === null ||
            choice === "3"
        ) {

            return;

        }


        // =================================
        // BACKUP
        // =================================

        if (choice === "1") {

            if (
                typeof ATTENDIFY_STORAGE ===
                "undefined"
            ) {

                alert(
                    "storage.js is not loaded."
                );

                return;

            }


            const success =
                await ATTENDIFY_STORAGE.backup();


            if (success) {

                showNotification(
                    "Backup completed successfully."
                );

            }


            return;

        }


        // =================================
        // RESTORE
        // =================================

        if (choice === "2") {

            if (
                typeof ATTENDIFY_STORAGE ===
                "undefined"
            ) {

                alert(
                    "storage.js is not loaded."
                );

                return;

            }


            const success =
                await ATTENDIFY_STORAGE.restore();


            if (!success) {

                return;

            }


            // ---------------------------------
            // REFRESH ATTENDANCE PAGE
            // ---------------------------------

            renderAttendance();

            updateStatistics();


            // ---------------------------------
            // NOTIFICATION
            // ---------------------------------

            showNotification(
                "Restore completed successfully."
            );


            return;

        }


        // =================================
        // INVALID CHOICE
        // =================================

        alert(
            "Invalid choice.\n\nPlease enter 1, 2 or 3."
        );

    }


    // =====================================
    // DATA FILE BUTTON
    // =====================================

    if (connectDataFile) {

        connectDataFile.addEventListener(

            "click",

            handleDataFileButton

        );

    }


    // =====================================
    // CURRENT TIME
    // =====================================

    function getCurrentTime() {

        const now = new Date();


        return now.toLocaleTimeString(

            "en-US",

            {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false
            }

        );

    }


    // =====================================
    // DISPLAY TIME
    // =====================================

    function getShortTime() {

        const now = new Date();


        return now.toLocaleTimeString(

            "en-US",

            {
                hour: "2-digit",
                minute: "2-digit",
                hour12: true
            }

        );

    }


    // =====================================
    // PARSE TIME
    // =====================================

    function parseTime(timeString) {

        if (!timeString) {

            return null;

        }


        const match =
            String(timeString)
                .trim()
                .match(
                    /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i
                );


        if (!match) {

            return null;

        }


        let hour =
            parseInt(
                match[1],
                10
            );


        const minute =
            parseInt(
                match[2],
                10
            );


        const period =
            match[4]
                ? match[4].toUpperCase()
                : null;


        if (
            minute < 0 ||
            minute > 59
        ) {

            return null;

        }


        if (period) {

            if (
                hour < 1 ||
                hour > 12
            ) {

                return null;

            }


            if (
                period === "PM" &&
                hour !== 12
            ) {

                hour += 12;

            }


            if (
                period === "AM" &&
                hour === 12
            ) {

                hour = 0;

            }

        }

        else {

            if (
                hour < 0 ||
                hour > 23
            ) {

                return null;

            }

        }


        return (
            hour * 60 +
            minute
        );

    }


    // =====================================
    // CHECK IF LATE
    // =====================================

    function isLate(timeString) {

        if (!timeString) {

            return false;

        }


        const settings =
            getWorkSettings();


        const actualMinutes =
            parseTime(timeString);


        const startMinutes =
            parseTime(
                settings.workStartTime
            );


        if (
            actualMinutes === null ||
            startMinutes === null
        ) {

            return false;

        }


        const gracePeriod =
            Number(
                settings.gracePeriod
            );


        const validGracePeriod =
            Number.isFinite(gracePeriod) &&
                gracePeriod >= 0
                ? gracePeriod
                : 15;


        const allowedUntil =
            startMinutes +
            validGracePeriod;


        return (
            actualMinutes >
            allowedUntil
        );

    }


    // =====================================
    // CALCULATE WORKING HOURS
    // =====================================

    function calculateWorkingHours(
        checkIn,
        checkOut
    ) {

        if (
            !checkIn ||
            !checkOut
        ) {

            return "-";

        }


        const start =
            parseTime(checkIn);


        const end =
            parseTime(checkOut);


        if (
            start === null ||
            end === null
        ) {

            return "-";

        }


        let difference =
            end - start;


        if (difference < 0) {

            difference +=
                24 * 60;

        }


        const hours =
            Math.floor(
                difference / 60
            );


        const minutes =
            difference % 60;


        return `${hours}h ${minutes}m`;

    }


    // =====================================
    // GET STATUS
    // =====================================

    function getStatus(
        employee,
        record
    ) {

        if (!record) {

            return {

                text: "Absent",
                className: "absent"

            };

        }


        if (
            record.status === "Leave"
        ) {

            return {

                text: "Leave",
                className: "leave"

            };

        }


        if (record.checkIn) {

            if (
                isLate(record.checkIn)
            ) {

                return {

                    text: "Late",
                    className: "late"

                };

            }


            return {

                text: "Present",
                className: "present"

            };

        }


        return {

            text: "Present",
            className: "present"

        };

    }


    // =====================================
    // RENDER ATTENDANCE
    // =====================================

    function renderAttendance() {

        const employees =
            getEmployees();


        const records =
            getAttendance();


        const date =
            attendanceDate
                ? attendanceDate.value
                : getToday();


        const search =
            attendanceSearch
                ? attendanceSearch.value
                    .toLowerCase()
                    .trim()
                : "";


        if (!attendanceTable) {

            return;

        }


        const filteredEmployees =
            employees.filter(
                function (employee) {

                    const name =
                        String(
                            employee.name || ""
                        ).toLowerCase();


                    const code =
                        String(
                            employee.code || ""
                        ).toLowerCase();


                    const department =
                        String(
                            employee.department || ""
                        ).toLowerCase();


                    return (

                        name.includes(search) ||

                        code.includes(search) ||

                        department.includes(search)

                    );

                }
            );


        attendanceTable.innerHTML = "";


        if (
            filteredEmployees.length === 0
        ) {

            attendanceTable.innerHTML = `

                <tr>

                    <td colspan="7">

                        <div class="empty-state">

                            <i class="fa-solid fa-users-slash"></i>

                            <h3>
                                No employees found
                            </h3>

                            <p>
                                Add employees first from the Employees page.
                            </p>

                        </div>

                    </td>

                </tr>

            `;


            updateStatistics();

            return;

        }


        filteredEmployees.forEach(
            function (employee) {

                const record =
                    records.find(
                        function (item) {

                            return (

                                String(
                                    item.employeeId
                                ) ===
                                String(
                                    employee.id
                                )

                                &&

                                item.date === date

                            );

                        }
                    );


                const status =
                    getStatus(
                        employee,
                        record
                    );


                const initials =
                    String(
                        employee.name || "NA"
                    )
                        .split(" ")
                        .map(
                            word => word[0]
                        )
                        .slice(0, 2)
                        .join("")
                        .toUpperCase();


                const workingHours =
                    calculateWorkingHours(

                        record
                            ? record.checkIn
                            : null,

                        record
                            ? record.checkOut
                            : null

                    );


                const checkIn =
                    record &&
                        record.checkIn
                        ? record.checkIn
                        : "-";


                const checkOut =
                    record &&
                        record.checkOut
                        ? record.checkOut
                        : "-";


                let actionHTML = "";


                // =================================
                // NO RECORD
                // =================================

                if (!record) {

                    actionHTML = `

                        <button
                            type="button"
                            class="attendance-action-btn check-in-action"
                            data-action="checkin"
                            data-id="${employee.id}">

                            <i class="fa-solid fa-right-to-bracket"></i>

                            Check In

                        </button>

                    `;

                }


                // =================================
                // CHECKED IN
                // =================================

                else if (!record.checkOut) {

                    actionHTML = `

                        <div class="attendance-actions">

                            <button
                                type="button"
                                class="attendance-action-btn check-out-action"
                                data-action="checkout"
                                data-id="${employee.id}">

                                <i class="fa-solid fa-right-from-bracket"></i>

                                Check Out

                            </button>


                            <button
                                type="button"
                                class="attendance-action-btn edit-attendance-action"
                                data-action="edit"
                                data-id="${employee.id}">

                                <i class="fa-solid fa-pen"></i>

                                Edit

                            </button>

                        </div>

                    `;

                }


                // =================================
                // COMPLETED
                // =================================

                else {

                    actionHTML = `

                        <div class="attendance-actions">

                            <span class="completed-attendance">

                                <i class="fa-solid fa-circle-check"></i>

                                Completed

                            </span>


                            <button
                                type="button"
                                class="attendance-action-btn edit-attendance-action"
                                data-action="edit"
                                data-id="${employee.id}">

                                <i class="fa-solid fa-pen"></i>

                                Edit

                            </button>

                        </div>

                    `;

                }


                const row =
                    document.createElement("tr");


                row.innerHTML = `

                    <td>

                        <div class="employee-cell">

                            <div class="employee-avatar">

                                ${initials}

                            </div>


                            <div>

                                <strong>
                                    ${employee.name}
                                </strong>

                                <span>
                                    ${employee.code || ""}
                                </span>

                            </div>

                        </div>

                    </td>


                    <td>
                        ${employee.department || "-"}
                    </td>


                    <td>
                        ${checkIn}
                    </td>


                    <td>
                        ${checkOut}
                    </td>


                    <td>
                        ${workingHours}
                    </td>


                    <td>

                        <span class="status ${status.className}">

                            ${status.text}

                        </span>

                    </td>


                    <td>

                        ${actionHTML}

                    </td>

                `;


                attendanceTable.appendChild(row);

            }
        );


        if (attendanceSummary) {

            attendanceSummary.textContent =
                `${filteredEmployees.length} employees`;

        }

    }


    // =====================================
    // UPDATE STATISTICS
    // =====================================

    function updateStatistics() {

        const employees =
            getEmployees();


        const records =
            getAttendance();


        const date =
            attendanceDate
                ? attendanceDate.value
                : getToday();


        let present = 0;
        let late = 0;
        let absent = 0;


        employees.forEach(
            function (employee) {

                const record =
                    records.find(
                        function (item) {

                            return (

                                String(
                                    item.employeeId
                                ) ===
                                String(
                                    employee.id
                                )

                                &&

                                item.date === date

                            );

                        }
                    );


                if (!record) {

                    absent++;

                }

                else if (
                    record.status === "Leave"
                ) {

                    absent++;

                }

                else if (
                    record.checkIn &&
                    isLate(record.checkIn)
                ) {

                    late++;

                }

                else {

                    present++;

                }

            }
        );


        if (attendanceTotal) {

            attendanceTotal.textContent =
                employees.length;

        }


        if (attendancePresent) {

            attendancePresent.textContent =
                present;

        }


        if (attendanceLate) {

            attendanceLate.textContent =
                late;

        }


        if (attendanceAbsent) {

            attendanceAbsent.textContent =
                absent;

        }


        if (selectedDateText) {

            selectedDateText.textContent =
                formatDate(date);

        }

    }


    // =====================================
    // OPEN ATTENDANCE MODAL
    // =====================================

    function openAttendanceModal(
        employee,
        action
    ) {

        selectedEmployee =
            employee;


        selectedAction =
            action;


        const actionText =
            action === "checkin"
                ? "Check In"
                : "Check Out";


        if (attendanceModalTitle) {

            attendanceModalTitle.textContent =
                actionText;

        }


        if (attendanceModalEmployee) {

            attendanceModalEmployee.textContent =
                `${employee.name} - ${employee.code || ""}`;

        }


        if (attendanceConfirmText) {

            attendanceConfirmText.textContent =

                action === "checkin"

                    ? `Are you sure you want to check in ${employee.name}?`

                    : `Are you sure you want to check out ${employee.name}?`;

        }


        if (attendanceModal) {

            attendanceModal.classList.add("show");

            attendanceModal.style.display =
                "flex";

        }


        updateModalClock();

    }


    // =====================================
    // CLOSE ATTENDANCE MODAL
    // =====================================

    function closeAttendance() {

        if (attendanceModal) {

            attendanceModal.classList.remove(
                "show"
            );

            attendanceModal.style.display =
                "none";

        }


        selectedEmployee = null;
        selectedAction = null;

    }


    // =====================================
    // MODAL CLOCK
    // =====================================

    function updateModalClock() {

        if (
            !attendanceModal ||
            attendanceModal.style.display !== "flex"
        ) {

            return;

        }


        if (attendanceModalTime) {

            attendanceModalTime.textContent =
                getCurrentTime();

        }

    }


    setInterval(
        updateModalClock,
        1000
    );


    // =====================================
    // CONFIRM CHECK IN / OUT
    // =====================================

    async function confirmAttendanceAction() {

        if (
            !selectedEmployee ||
            !selectedAction
        ) {

            return;

        }


        const date =
            attendanceDate
                ? attendanceDate.value
                : getToday();


        const records =
            getAttendance();


        let record =
            records.find(
                function (item) {

                    return (

                        String(
                            item.employeeId
                        ) ===
                        String(
                            selectedEmployee.id
                        )

                        &&

                        item.date === date

                    );

                }
            );


        // =================================
        // CHECK IN
        // =================================

        if (
            selectedAction === "checkin"
        ) {

            if (record) {

                alert(
                    "This employee already has an attendance record."
                );


                closeAttendance();

                return;

            }


            const time24 =
                getCurrentTime();


            const timeDisplay =
                getShortTime();


            const late =
                isLate(time24);


            record = {

                id:
                    Date.now().toString(),

                employeeId:
                    selectedEmployee.id,

                employeeName:
                    selectedEmployee.name,

                date:
                    date,

                checkIn:
                    timeDisplay,

                checkOut:
                    null,

                status:
                    late
                        ? "Late"
                        : "Present",

                editReason:
                    null,

                editedBy:
                    null,

                editedAt:
                    null

            };


            records.push(record);


            await saveAttendance(
                records
            );


            closeAttendance();


            renderAttendance();

            updateStatistics();


            showNotification(

                late

                    ? `${selectedEmployee.name} checked in late.`

                    : `${selectedEmployee.name} checked in successfully.`

            );


            return;

        }


        // =================================
        // CHECK OUT
        // =================================

        if (
            selectedAction === "checkout"
        ) {

            if (!record) {

                alert(
                    "Employee has not checked in yet."
                );


                closeAttendance();

                return;

            }


            if (record.checkOut) {

                alert(
                    "This employee has already checked out."
                );


                closeAttendance();

                return;

            }


            record.checkOut =
                getShortTime();


            if (record.checkIn) {

                record.status =
                    isLate(
                        record.checkIn
                    )
                        ? "Late"
                        : "Present";

            }


            await saveAttendance(
                records
            );


            closeAttendance();


            renderAttendance();

            updateStatistics();


            showNotification(
                `${selectedEmployee.name} checked out successfully.`
            );

        }

    }


    // =====================================
    // OPEN EDIT ATTENDANCE
    // =====================================

    function openEditAttendanceModal(
        employee
    ) {

        const records =
            getAttendance();


        const date =
            attendanceDate
                ? attendanceDate.value
                : getToday();


        const record =
            records.find(
                function (item) {

                    return (

                        String(
                            item.employeeId
                        ) ===
                        String(
                            employee.id
                        )

                        &&

                        item.date === date

                    );

                }
            );


        if (!record) {

            alert(
                "No attendance record found."
            );

            return;

        }


        selectedAttendanceRecord =
            record;


        if (editEmployeeName) {

            editEmployeeName.textContent =
                `${employee.name} - ${employee.code || ""}`;

        }


        if (editAttendanceDate) {

            editAttendanceDate.value =
                record.date || "";

        }


        if (editCheckIn) {

            editCheckIn.value =
                convertTo24Hour(
                    record.checkIn
                );

        }


        if (editCheckOut) {

            editCheckOut.value =
                convertTo24Hour(
                    record.checkOut
                );

        }


        if (editAttendanceReason) {

            editAttendanceReason.value =
                record.editReason || "";

        }


        if (editAttendanceModal) {

            editAttendanceModal.classList.add(
                "show"
            );

            editAttendanceModal.style.display =
                "flex";

        }

    }


    // =====================================
    // CONVERT TO 24 HOUR
    // =====================================

    function convertTo24Hour(
        timeString
    ) {

        if (!timeString) {

            return "";

        }


        const match =
            String(timeString)
                .trim()
                .match(
                    /^(\d{1,2}):(\d{2})(?::(\d{2}))?\s*(AM|PM)?$/i
                );


        if (!match) {

            return "";

        }


        let hour =
            parseInt(
                match[1],
                10
            );


        const minute =
            match[2];


        const period =
            match[4]
                ? match[4].toUpperCase()
                : null;


        if (
            period === "PM" &&
            hour !== 12
        ) {

            hour += 12;

        }


        if (
            period === "AM" &&
            hour === 12
        ) {

            hour = 0;

        }


        return `${String(hour).padStart(2, "0")}:${minute}`;

    }


    // =====================================
    // FORMAT 24H TO DISPLAY
    // =====================================

    function formatTimeForDisplay(
        time
    ) {

        if (!time) {

            return null;

        }


        const parts =
            time.split(":");


        let hour =
            parseInt(
                parts[0],
                10
            );


        const minute =
            parts[1];


        const period =
            hour >= 12
                ? "PM"
                : "AM";


        if (hour === 0) {

            hour = 12;

        }

        else if (hour > 12) {

            hour -= 12;

        }


        return `${String(hour).padStart(2, "0")}:${minute} ${period}`;

    }


    // =====================================
    // CLOSE EDIT MODAL
    // =====================================

    function closeEditAttendance() {

        if (editAttendanceModal) {

            editAttendanceModal.classList.remove(
                "show"
            );

            editAttendanceModal.style.display =
                "none";

        }


        selectedAttendanceRecord =
            null;

    }


    // =====================================
    // SAVE EDITED ATTENDANCE
    // =====================================

    async function saveEditedAttendance() {

        if (!selectedAttendanceRecord) {

            return;

        }


        const newDate =
            editAttendanceDate
                ? editAttendanceDate.value
                : "";


        const newCheckIn =
            editCheckIn
                ? editCheckIn.value
                : "";


        const newCheckOut =
            editCheckOut
                ? editCheckOut.value
                : "";


        const reason =
            editAttendanceReason
                ? editAttendanceReason.value.trim()
                : "";


        if (!newDate) {

            alert(
                "Please select attendance date."
            );

            return;

        }


        if (!newCheckIn) {

            alert(
                "Please enter Check In time."
            );

            return;

        }


        const checkInMinutes =
            parseTime(newCheckIn);


        const checkOutMinutes =
            newCheckOut
                ? parseTime(newCheckOut)
                : null;


        if (checkInMinutes === null) {

            alert(
                "Please enter a valid Check In time."
            );

            return;

        }


        if (
            newCheckOut &&
            checkOutMinutes === null
        ) {

            alert(
                "Please enter a valid Check Out time."
            );

            return;

        }


        if (
            newCheckOut &&
            checkOutMinutes <= checkInMinutes
        ) {

            alert(
                "Check Out must be after Check In."
            );

            return;

        }


        if (!reason) {

            alert(
                "Please enter a reason for the manual adjustment."
            );

            return;

        }


        const records =
            getAttendance();


        const recordIndex =
            records.findIndex(
                function (record) {

                    return (

                        String(
                            record.id
                        ) ===
                        String(
                            selectedAttendanceRecord.id
                        )

                    );

                }
            );


        if (recordIndex === -1) {

            alert(
                "Attendance record not found."
            );

            return;

        }


        const duplicate =
            records.find(
                function (record, index) {

                    return (

                        index !== recordIndex &&

                        String(
                            record.employeeId
                        ) ===
                        String(
                            selectedAttendanceRecord.employeeId
                        )

                        &&

                        record.date === newDate

                    );

                }
            );


        if (duplicate) {

            alert(
                "This employee already has an attendance record on this date."
            );

            return;

        }


        const oldRecord =
            records[recordIndex];


        const oldCheckIn =
            oldRecord.checkIn || "-";


        const oldCheckOut =
            oldRecord.checkOut || "-";


        const oldDate =
            oldRecord.date || "-";


        const checkInDisplay =
            formatTimeForDisplay(
                newCheckIn
            );


        const checkOutDisplay =
            newCheckOut
                ? formatTimeForDisplay(
                    newCheckOut
                )
                : null;


        const newCheckOutValue =
            checkOutDisplay || "-";


        const late =
            isLate(newCheckIn);


        const changes = [];


        if (
            oldCheckIn !==
            checkInDisplay
        ) {

            changes.push({

                field:
                    "Check In",

                oldValue:
                    oldCheckIn,

                newValue:
                    checkInDisplay

            });

        }


        if (
            oldCheckOut !==
            newCheckOutValue
        ) {

            changes.push({

                field:
                    "Check Out",

                oldValue:
                    oldCheckOut,

                newValue:
                    newCheckOutValue

            });

        }


        if (
            oldDate !==
            newDate
        ) {

            changes.push({

                field:
                    "Date",

                oldValue:
                    oldDate,

                newValue:
                    newDate

            });

        }


        // =================================
        // AUDIT LOG
        // =================================

        if (
            changes.length > 0
        ) {

            const auditLogs =
                getAuditLogs();


            auditLogs.push({

                id:
                    Date.now().toString(),

                employeeId:
                    oldRecord.employeeId,

                employeeName:
                    oldRecord.employeeName,

                attendanceId:
                    oldRecord.id,

                changes:
                    changes,

                reason:
                    reason,

                modifiedBy:
                    "Admin",

                modifiedAt:
                    new Date().toISOString()

            });


            localStorage.setItem(

                AUDIT_KEY,

                JSON.stringify(
                    auditLogs
                )

            );

        }


        // =================================
        // UPDATE RECORD
        // =================================

        records[recordIndex] = {

            ...oldRecord,

            date:
                newDate,

            checkIn:
                checkInDisplay,

            checkOut:
                checkOutDisplay,

            status:
                late
                    ? "Late"
                    : "Present",

            editReason:
                reason,

            editedBy:
                "Admin",

            editedAt:
                new Date().toISOString()

        };


        // =================================
        // SAVE
        // =================================

        localStorage.setItem(

            ATTENDANCE_KEY,

            JSON.stringify(
                records
            )

        );


        await saveAllDataToFile();


        closeEditAttendance();


        renderAttendance();

        updateStatistics();


        if (
            changes.length > 0
        ) {

            showNotification(
                "Attendance updated and audit log created."
            );

        }

        else {

            showNotification(
                "Attendance saved successfully."
            );

        }

    }


    // =====================================
    // NOTIFICATION
    // =====================================

    function showNotification(
        message
    ) {

        const notification =
            document.createElement("div");


        notification.className =
            "attendance-notification";


        notification.innerHTML = `

            <i class="fa-solid fa-circle-check"></i>

            <span>
                ${message}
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
    // TABLE ACTIONS
    // =====================================

    if (attendanceTable) {

        attendanceTable.addEventListener(

            "click",

            function (event) {

                const button =
                    event.target.closest(
                        "button"
                    );


                if (!button) {

                    return;

                }


                const employeeId =
                    button.dataset.id;


                const action =
                    button.dataset.action;


                const employees =
                    getEmployees();


                const employee =
                    employees.find(
                        function (item) {

                            return (

                                String(
                                    item.id
                                ) ===
                                String(
                                    employeeId
                                )

                            );

                        }
                    );


                if (!employee) {

                    return;

                }


                if (
                    action === "checkin" ||
                    action === "checkout"
                ) {

                    openAttendanceModal(
                        employee,
                        action
                    );

                }


                if (
                    action === "edit"
                ) {

                    openEditAttendanceModal(
                        employee
                    );

                }

            }

        );

    }


    // =====================================
    // CONFIRM ATTENDANCE
    // =====================================

    if (confirmAttendance) {

        confirmAttendance.addEventListener(

            "click",

            confirmAttendanceAction

        );

    }


    // =====================================
    // CLOSE ATTENDANCE MODAL
    // =====================================

    if (closeAttendanceModal) {

        closeAttendanceModal.addEventListener(

            "click",

            closeAttendance

        );

    }


    if (cancelAttendance) {

        cancelAttendance.addEventListener(

            "click",

            closeAttendance

        );

    }


    if (attendanceModal) {

        attendanceModal.addEventListener(

            "click",

            function (event) {

                if (
                    event.target ===
                    attendanceModal
                ) {

                    closeAttendance();

                }

            }

        );

    }


    // =====================================
    // EDIT MODAL EVENTS
    // =====================================

    if (closeEditAttendanceModal) {

        closeEditAttendanceModal.addEventListener(

            "click",

            closeEditAttendance

        );

    }


    if (cancelEditAttendance) {

        cancelEditAttendance.addEventListener(

            "click",

            closeEditAttendance

        );

    }


    if (saveEditAttendance) {

        saveEditAttendance.addEventListener(

            "click",

            saveEditedAttendance

        );

    }


    if (editAttendanceModal) {

        editAttendanceModal.addEventListener(

            "click",

            function (event) {

                if (
                    event.target ===
                    editAttendanceModal
                ) {

                    closeEditAttendance();

                }

            }

        );

    }


    // =====================================
    // SEARCH
    // =====================================

    if (attendanceSearch) {

        attendanceSearch.addEventListener(

            "input",

            function () {

                renderAttendance();

            }

        );

    }


    // =====================================
    // DATE CHANGE
    // =====================================

    if (attendanceDate) {

        attendanceDate.addEventListener(

            "change",

            function () {

                renderAttendance();

                updateStatistics();

            }

        );

    }


    // =====================================
    // TODAY BUTTON
    // =====================================

    if (todayButton) {

        todayButton.addEventListener(

            "click",

            function () {

                attendanceDate.value =
                    getToday();

                renderAttendance();

                updateStatistics();

            }

        );

    }


    // =====================================
    // CURRENT DATE
    // =====================================

    const currentDate =
        document.getElementById(
            "currentDate"
        );


    if (currentDate) {

        currentDate.textContent =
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


    // =====================================
    // INITIAL DATE
    // =====================================

    if (attendanceDate) {

        attendanceDate.value =
            getToday();

    }


    // =====================================
    // INITIAL RENDER
    // =====================================

    renderAttendance();

    updateStatistics();

});