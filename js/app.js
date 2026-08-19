// ============================================
// ATTENDIFY - GLOBAL DASHBOARD APP
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Attendify Dashboard Started");


    // =========================================
    // STORAGE KEYS
    // =========================================

    const EMPLOYEES_KEY = "CAISI_employees";
    const ATTENDANCE_KEY = "CAISI_attendance";
    const AUDIT_KEY = "CAISI_audit_logs";
    const THEME_KEY = "CAISI_theme";


    // =========================================
    // STORAGE HELPERS
    // =========================================

    function getEmployees() {

        try {

            const data =
                JSON.parse(
                    localStorage.getItem(EMPLOYEES_KEY)
                );

            return Array.isArray(data)
                ? data
                : [];

        } catch (error) {

            console.error(
                "Error loading employees:",
                error
            );

            return [];

        }

    }


    function getAttendance() {

        try {

            const data =
                JSON.parse(
                    localStorage.getItem(ATTENDANCE_KEY)
                );

            return Array.isArray(data)
                ? data
                : [];

        } catch (error) {

            console.error(
                "Error loading attendance:",
                error
            );

            return [];

        }

    }


    function getAuditLogs() {

        try {

            const data =
                JSON.parse(
                    localStorage.getItem(AUDIT_KEY)
                );

            return Array.isArray(data)
                ? data
                : [];

        } catch (error) {

            console.error(
                "Error loading audit logs:",
                error
            );

            return [];

        }

    }


    // =========================================
    // DATE
    // =========================================

    function getTodayString() {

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


    function formatDate(date) {

        if (!date) {
            return "-";
        }

        const d =
            new Date(date);

        if (
            isNaN(
                d.getTime()
            )
        ) {

            return "-";

        }

        return d.toLocaleDateString(
            "en-US",
            {
                month: "short",
                day: "numeric",
                year: "numeric"
            }
        );

    }


    function formatDateToStorage(date) {

        const year =
            date.getFullYear();

        const month =
            String(
                date.getMonth() + 1
            ).padStart(2, "0");

        const day =
            String(
                date.getDate()
            ).padStart(2, "0");

        return `${year}-${month}-${day}`;

    }


    // =========================================
    // HEADER DATE
    // =========================================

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


    // =========================================
    // CLOCK
    // =========================================

    function updateClock() {

        const timeElement =
            document.getElementById(
                "currentTime"
            );

        const dayElement =
            document.getElementById(
                "currentDay"
            );

        if (
            !timeElement ||
            !dayElement
        ) {

            return;

        }

        const now =
            new Date();

        timeElement.textContent =
            now.toLocaleTimeString(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    second: "2-digit"
                }
            );

        dayElement.textContent =
            now.toLocaleDateString(
                "en-US",
                {
                    weekday: "long",
                    month: "long",
                    day: "numeric"
                }
            );

    }


    updateClock();

    setInterval(
        updateClock,
        1000
    );


    // =========================================
    // EMPLOYEE HELPERS
    // =========================================

    function isActiveEmployee(employee) {

        return (
            String(
                employee?.status ?? ""
            )
                .trim()
                .toLowerCase() === "active"
        );

    }


    function getEmployeeId(employee) {

        return (
            employee?.id ??
            employee?.employeeId ??
            employee?.employee_id ??
            null
        );

    }


    function findEmployee(
        employeeId,
        employees
    ) {

        if (
            employeeId === null ||
            employeeId === undefined
        ) {

            return null;

        }

        return employees.find(
            function (employee) {

                return String(
                    getEmployeeId(employee)
                ) === String(employeeId);

            }
        ) || null;

    }


    function getEmployeeName(
        record,
        employees
    ) {

        const employeeId =
            record?.employeeId ??
            record?.employee_id ??
            record?.empId ??
            null;

        const employee =
            findEmployee(
                employeeId,
                employees
            );

        if (employee) {

            return (
                employee.name ??
                employee.fullName ??
                `${employee.firstName ?? ""} ${employee.lastName ?? ""}`.trim()
            );

        }

        return (
            record?.employeeName ??
            record?.name ??
            "Unknown Employee"
        );

    }


    function getDepartment(
        record,
        employees
    ) {

        const employeeId =
            record?.employeeId ??
            record?.employee_id ??
            record?.empId ??
            null;

        const employee =
            findEmployee(
                employeeId,
                employees
            );

        if (employee) {

            return (
                employee.department ??
                employee.departmentName ??
                "-"
            );

        }

        return (
            record?.department ??
            record?.departmentName ??
            "-"
        );

    }


    // =========================================
    // ATTENDANCE HELPERS
    // =========================================

    function getAttendanceEmployeeId(record) {

        return (
            record?.employeeId ??
            record?.employee_id ??
            record?.empId ??
            null
        );

    }


    function getAttendanceDate(record) {

        return (
            record?.date ??
            record?.attendanceDate ??
            record?.day ??
            ""
        );

    }


    function getCheckIn(record) {

        return (
            record?.checkIn ??
            record?.check_in ??
            record?.inTime ??
            record?.timeIn ??
            ""
        );

    }


    function getCheckOut(record) {

        return (
            record?.checkOut ??
            record?.check_out ??
            record?.outTime ??
            record?.timeOut ??
            ""
        );

    }


    function getStatus(record) {

        return String(
            record?.status ??
            record?.attendanceStatus ??
            ""
        )
            .trim()
            .toLowerCase();

    }


    function isAttendanceForToday(record) {

        const date =
            String(
                getAttendanceDate(record)
            )
                .substring(0, 10);

        return (
            date ===
            getTodayString()
        );

    }


    function getTodayAttendance() {

        return getAttendance().filter(
            function (record) {

                return isAttendanceForToday(
                    record
                );

            }
        );

    }


    // =========================================
    // STATUS CHECKS
    // =========================================

    function isPresentStatus(status) {

        return (
            status === "present" ||
            status === "on time" ||
            status === "ontime"
        );

    }


    function isLateStatus(status) {

        return (
            status === "late" ||
            status === "delayed"
        );

    }


    function isAbsentStatus(status) {

        return (
            status === "absent"
        );

    }


    // =========================================
    // DASHBOARD STATISTICS
    // =========================================

    function calculateTodayStatistics() {

        const employees =
            getEmployees();

        const activeEmployees =
            employees.filter(
                isActiveEmployee
            );

        const attendance =
            getTodayAttendance();


        /*
            Only active employees are included.
        */

        const activeEmployeeIds =
            new Set(
                activeEmployees.map(
                    function (employee) {

                        return String(
                            getEmployeeId(employee)
                        );

                    }
                )
            );


        /*
            Track employee status.

            Important:
            One employee should only be counted once.
        */

        const employeeStatuses =
            new Map();


        attendance.forEach(
            function (record) {

                const employeeId =
                    getAttendanceEmployeeId(
                        record
                    );

                if (
                    employeeId === null ||
                    employeeId === undefined
                ) {

                    return;

                }


                const id =
                    String(employeeId);


                /*
                    Ignore attendance
                    for inactive employees.
                */

                if (
                    !activeEmployeeIds.has(id)
                ) {

                    return;

                }


                const status =
                    getStatus(record);


                /*
                    Absent must NEVER
                    be counted as present.
                */

                if (
                    isAbsentStatus(status)
                ) {

                    employeeStatuses.set(
                        id,
                        "absent"
                    );

                    return;

                }


                /*
                    Late has priority over Present.
                */

                if (
                    isLateStatus(status)
                ) {

                    employeeStatuses.set(
                        id,
                        "late"
                    );

                    return;

                }


                if (
                    isPresentStatus(status)
                ) {

                    /*
                        Don't overwrite Late
                        with Present.
                    */

                    if (
                        employeeStatuses.get(id) !==
                        "late"
                    ) {

                        employeeStatuses.set(
                            id,
                            "present"
                        );

                    }

                    return;

                }


                /*
                    Fallback:
                    If employee has a check-in
                    but no status, consider
                    the employee Present.
                */

                if (
                    getCheckIn(record)
                ) {

                    if (
                        employeeStatuses.get(id) !==
                        "late"
                    ) {

                        employeeStatuses.set(
                            id,
                            "present"
                        );

                    }

                }

            }
        );


        let presentCount = 0;
        let lateCount = 0;


        employeeStatuses.forEach(
            function (status) {

                if (
                    status === "late"
                ) {

                    lateCount++;

                }
                else if (
                    status === "present"
                ) {

                    presentCount++;

                }

            }
        );


        /*
            Absent means active employee
            without Present/Late attendance.
        */

        const absentCount =
            Math.max(
                activeEmployees.length -
                presentCount -
                lateCount,
                0
            );


        return {

            totalEmployees:
                activeEmployees.length,

            present:
                presentCount,

            late:
                lateCount,

            absent:
                absentCount

        };

    }


    // =========================================
    // UPDATE DASHBOARD CARDS
    // =========================================

    function updateDashboardStats() {

        const stats =
            calculateTodayStatistics();


        const totalElement =
            document.getElementById(
                "totalEmployees"
            );

        const presentElement =
            document.getElementById(
                "presentToday"
            );

        const absentElement =
            document.getElementById(
                "absentToday"
            );

        const lateElement =
            document.getElementById(
                "lateToday"
            );


        if (totalElement) {

            totalElement.textContent =
                stats.totalEmployees;

        }


        if (presentElement) {

            presentElement.textContent =
                stats.present;

        }


        if (absentElement) {

            absentElement.textContent =
                stats.absent;

        }


        if (lateElement) {

            lateElement.textContent =
                stats.late;

        }

    }


    // =========================================
    // WORKING HOURS
    // =========================================

    function parseTimeToMinutes(time) {

        if (!time) {
            return null;
        }


        const value =
            String(time)
                .trim()
                .toUpperCase();


        /*
            24 hour format
        */

        let match =
            value.match(
                /^(\d{1,2}):(\d{2})$/
            );


        if (match) {

            const hours =
                Number(match[1]);

            const minutes =
                Number(match[2]);


            if (
                hours >= 0 &&
                hours <= 23 &&
                minutes >= 0 &&
                minutes <= 59
            ) {

                return (
                    hours * 60 +
                    minutes
                );

            }

        }


        /*
            12 hour format
        */

        match =
            value.match(
                /^(\d{1,2}):(\d{2})\s*(AM|PM)$/
            );


        if (match) {

            let hours =
                Number(match[1]);

            const minutes =
                Number(match[2]);

            const period =
                match[3];


            if (
                hours < 1 ||
                hours > 12 ||
                minutes < 0 ||
                minutes > 59
            ) {

                return null;

            }


            if (
                hours === 12
            ) {

                hours = 0;

            }


            if (
                period === "PM"
            ) {

                hours += 12;

            }


            return (
                hours * 60 +
                minutes
            );

        }


        return null;

    }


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
            parseTimeToMinutes(
                checkIn
            );

        const end =
            parseTimeToMinutes(
                checkOut
            );


        if (
            start === null ||
            end === null
        ) {

            return "-";

        }


        let difference =
            end - start;


        if (
            difference < 0
        ) {

            difference +=
                24 * 60;

        }


        const hours =
            Math.floor(
                difference / 60
            );


        const minutes =
            difference % 60;


        return `${hours}h ${String(minutes).padStart(2, "0")}m`;

    }


    // =========================================
    // INITIALS
    // =========================================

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


    // =========================================
    // ESCAPE HTML
    // =========================================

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


    // =========================================
    // STATUS BADGE
    // =========================================

    function createStatusBadge(record) {

        const status =
            getStatus(record);


        if (
            isPresentStatus(status)
        ) {

            return `
                <span class="status-badge present">
                    <i class="fa-solid fa-circle-check"></i>
                    Present
                </span>
            `;

        }


        if (
            isLateStatus(status)
        ) {

            return `
                <span class="status-badge late">
                    <i class="fa-solid fa-clock"></i>
                    Late
                </span>
            `;

        }


        if (
            isAbsentStatus(status)
        ) {

            return `
                <span class="status-badge absent">
                    <i class="fa-solid fa-circle-xmark"></i>
                    Absent
                </span>
            `;

        }


        if (
            getCheckIn(record)
        ) {

            return `
                <span class="status-badge present">
                    <i class="fa-solid fa-circle-check"></i>
                    Present
                </span>
            `;

        }


        return `
            <span class="status-badge">
                Unknown
            </span>
        `;

    }


    // =========================================
    // RECENT ATTENDANCE
    // =========================================

    function renderRecentAttendance() {

        const table =
            document.getElementById(
                "attendanceTable"
            );


        if (!table) {
            return;
        }


        const employees =
            getEmployees();


        const activeEmployeeIds =
            new Set(
                employees
                    .filter(
                        isActiveEmployee
                    )
                    .map(
                        function (employee) {

                            return String(
                                getEmployeeId(employee)
                            );

                        }
                    )
            );


        const attendance =
            getTodayAttendance()
                .filter(
                    function (record) {

                        const id =
                            getAttendanceEmployeeId(
                                record
                            );

                        return (
                            id !== null &&
                            activeEmployeeIds.has(
                                String(id)
                            )
                        );

                    }
                );


        const sorted =
            [...attendance]
                .sort(
                    function (a, b) {

                        const timeA =
                            getCheckIn(a) || "";

                        const timeB =
                            getCheckIn(b) || "";

                        return timeB.localeCompare(
                            timeA
                        );

                    }
                )
                .slice(0, 8);


        if (
            sorted.length === 0
        ) {

            table.innerHTML = `

                <tr>

                    <td
                        colspan="6"
                        class="empty-table"
                    >

                        <div class="empty-state">

                            <i class="fa-solid fa-calendar-xmark"></i>

                            <p>
                                No attendance records for today
                            </p>

                        </div>

                    </td>

                </tr>

            `;

            return;

        }


        table.innerHTML =
            sorted.map(
                function (record) {

                    const name =
                        getEmployeeName(
                            record,
                            employees
                        );


                    const department =
                        getDepartment(
                            record,
                            employees
                        );


                    const checkIn =
                        getCheckIn(record) ||
                        "-";


                    const checkOut =
                        getCheckOut(record) ||
                        "-";


                    const hours =
                        calculateWorkingHours(
                            checkIn,
                            checkOut
                        );


                    const status =
                        createStatusBadge(
                            record
                        );


                    return `

                        <tr>

                            <td>

                                <div class="employee-cell">

                                    <div class="employee-avatar">

                                        ${getInitials(name)}

                                    </div>

                                    <div>

                                        <strong>
                                            ${escapeHtml(name)}
                                        </strong>

                                    </div>

                                </div>

                            </td>


                            <td>
                                ${escapeHtml(department)}
                            </td>


                            <td>
                                ${escapeHtml(checkIn)}
                            </td>


                            <td>
                                ${escapeHtml(checkOut)}
                            </td>


                            <td>
                                ${hours}
                            </td>


                            <td>
                                ${status}
                            </td>

                        </tr>

                    `;

                }
            )
                .join("");

    }


    // =========================================
    // AUDIT LOGS
    // =========================================

    function getAuditTimestamp(log) {

        const value =
            log?.modifiedAt ??
            log?.timestamp ??
            log?.date ??
            log?.createdAt ??
            null;


        if (!value) {
            return 0;
        }


        const date =
            new Date(value);


        return isNaN(
            date.getTime()
        )
            ? 0
            : date.getTime();

    }


    function renderRecentAuditLogs() {

        const container =
            document.getElementById(
                "recentAuditLogs"
            );


        if (!container) {
            return;
        }


        const logs =
            getAuditLogs();


        const sorted =
            [...logs]
                .sort(
                    function (a, b) {

                        return (
                            getAuditTimestamp(b) -
                            getAuditTimestamp(a)
                        );

                    }
                )
                .slice(0, 5);


        if (
            sorted.length === 0
        ) {

            container.innerHTML = `

                <div class="empty-state">

                    <i class="fa-solid fa-clock-rotate-left"></i>

                    <p>
                        No recent activity
                    </p>

                </div>

            `;

            return;

        }


        container.innerHTML =
            sorted.map(
                function (log) {

                    const employee =
                        log.employeeName ??
                        log.employee ??
                        "Employee";


                    const action =
                        log.action ??
                        log.type ??
                        "Updated attendance";


                    const modifiedBy =
                        log.modifiedBy ??
                        log.editedBy ??
                        log.user ??
                        log.admin ??
                        "Admin";


                    const timestamp =
                        getAuditTimestamp(log);


                    return `

                        <div class="audit-item">

                            <div class="audit-icon">

                                <i class="fa-solid fa-pen"></i>

                            </div>


                            <div class="audit-content">

                                <strong>
                                    ${escapeHtml(action)}
                                </strong>

                                <p>
                                    ${escapeHtml(employee)}
                                </p>

                                <small>
                                    Modified by
                                    ${escapeHtml(modifiedBy)}
                                </small>

                            </div>


                            <time>
                                ${formatDate(timestamp)}
                            </time>

                        </div>

                    `;

                }
            )
                .join("");

    }


    // =========================================
    // CHART
    // =========================================

    let attendanceChart = null;


    function getLast7Days() {

        const result = [];

        const today =
            new Date();


        for (
            let i = 6;
            i >= 0;
            i--
        ) {

            const date =
                new Date(today);

            date.setDate(
                today.getDate() - i
            );

            result.push(date);

        }


        return result;

    }


    function calculateDayStatistics(
        date,
        employees,
        attendance
    ) {

        const activeEmployees =
            employees.filter(
                isActiveEmployee
            );


        const activeIds =
            new Set(
                activeEmployees.map(
                    function (employee) {

                        return String(
                            getEmployeeId(employee)
                        );

                    }
                )
            );


        const dateString =
            formatDateToStorage(
                date
            );


        const records =
            attendance.filter(
                function (record) {

                    const recordDate =
                        String(
                            getAttendanceDate(
                                record
                            )
                        )
                            .substring(0, 10);


                    return (
                        recordDate ===
                        dateString
                    );

                }
            );


        const statuses =
            new Map();


        records.forEach(
            function (record) {

                const employeeId =
                    getAttendanceEmployeeId(
                        record
                    );


                if (
                    employeeId === null ||
                    employeeId === undefined
                ) {

                    return;

                }


                const id =
                    String(employeeId);


                if (
                    !activeIds.has(id)
                ) {

                    return;

                }


                const status =
                    getStatus(record);


                if (
                    isAbsentStatus(status)
                ) {

                    statuses.set(
                        id,
                        "absent"
                    );

                }
                else if (
                    isLateStatus(status)
                ) {

                    statuses.set(
                        id,
                        "late"
                    );

                }
                else if (
                    isPresentStatus(status) ||
                    getCheckIn(record)
                ) {

                    if (
                        statuses.get(id) !==
                        "late"
                    ) {

                        statuses.set(
                            id,
                            "present"
                        );

                    }

                }

            }
        );


        let present = 0;
        let late = 0;


        statuses.forEach(
            function (status) {

                if (
                    status === "late"
                ) {

                    late++;

                }
                else if (
                    status === "present"
                ) {

                    present++;

                }

            }
        );


        const absent =
            Math.max(
                activeEmployees.length -
                present -
                late,
                0
            );


        return {

            present,
            late,
            absent

        };

    }


    function renderAttendanceChart() {

        const chartElement =
            document.getElementById(
                "attendanceChart"
            );


        if (
            !chartElement ||
            typeof Chart === "undefined"
        ) {

            console.warn(
                "Chart.js not available"
            );

            return;

        }


        const employees =
            getEmployees();


        const attendance =
            getAttendance();


        const days =
            getLast7Days();


        const labels =
            days.map(
                function (date) {

                    return date.toLocaleDateString(
                        "en-US",
                        {
                            weekday: "short"
                        }
                    );

                }
            );


        const presentData = [];
        const absentData = [];
        const lateData = [];


        days.forEach(
            function (date) {

                const stats =
                    calculateDayStatistics(
                        date,
                        employees,
                        attendance
                    );


                presentData.push(
                    stats.present
                );


                absentData.push(
                    stats.absent
                );


                lateData.push(
                    stats.late
                );

            }
        );


        if (
            attendanceChart
        ) {

            attendanceChart.destroy();

        }


        const context =
            chartElement.getContext("2d");


        if (!context) {
            return;
        }


        attendanceChart =
            new Chart(
                context,
                {

                    type: "line",

                    data: {

                        labels: labels,

                        datasets: [

                            {

                                label: "Present",

                                data: presentData,

                                borderWidth: 3,

                                tension: 0.4,

                                fill: false

                            },

                            {

                                label: "Absent",

                                data: absentData,

                                borderWidth: 3,

                                tension: 0.4,

                                fill: false

                            },

                            {

                                label: "Late",

                                data: lateData,

                                borderWidth: 2,

                                tension: 0.4,

                                fill: false

                            }

                        ]

                    },


                    options: {

                        responsive: true,

                        maintainAspectRatio: false,

                        interaction: {

                            intersect: false,

                            mode: "index"

                        },


                        plugins: {

                            legend: {

                                position: "bottom"

                            }

                        },


                        scales: {

                            y: {

                                beginAtZero: true,

                                ticks: {

                                    precision: 0

                                }

                            }

                        }

                    }

                }
            );

    }


    // =========================================
    // QUICK ATTENDANCE
    // =========================================

    function dashboardCheckIn() {

        window.location.href =
            "attendance.html";

    }


    function dashboardCheckOut() {

        window.location.href =
            "attendance.html";

    }


    function setupDashboardButtons() {

        const checkInButton =
            document.getElementById(
                "dashboardCheckIn"
            );


        const checkOutButton =
            document.getElementById(
                "dashboardCheckOut"
            );


        if (checkInButton) {

            checkInButton.addEventListener(
                "click",
                dashboardCheckIn
            );

        }


        if (checkOutButton) {

            checkOutButton.addEventListener(
                "click",
                dashboardCheckOut
            );

        }

    }


    // =========================================
    // PERIOD SELECT
    // =========================================

    function setupPeriodSelect() {

        const select =
            document.getElementById(
                "periodSelect"
            );


        if (!select) {
            return;
        }


        select.addEventListener(
            "change",
            function () {

                /*
                    Currently the chart
                    uses the last 7 days.

                    Month / Year can be
                    implemented later.
                */

                renderAttendanceChart();

            }
        );

    }


    // =========================================
    // THEME
    // =========================================

    function applyTheme() {

        const savedTheme =
            localStorage.getItem(
                THEME_KEY
            );


        const isDark =
            savedTheme === "dark";


        document.body.classList.toggle(
            "dark-mode",
            isDark
        );


        updateThemeIcons(
            isDark
        );

    }


    function updateThemeIcons(
        isDark
    ) {

        const buttons =
            document.querySelectorAll(
                "#themeToggle, #darkModeToggle"
            );


        buttons.forEach(
            function (button) {

                const icon =
                    button.querySelector("i");


                if (!icon) {
                    return;
                }


                icon.classList.remove(
                    "fa-moon",
                    "fa-sun"
                );


                icon.classList.add(
                    isDark
                        ? "fa-sun"
                        : "fa-moon"
                );


                button.setAttribute(
                    "title",
                    isDark
                        ? "Switch to Light Mode"
                        : "Switch to Dark Mode"
                );

            }
        );

    }


    function toggleTheme() {

        const isDark =
            document.body.classList.toggle(
                "dark-mode"
            );


        localStorage.setItem(
            THEME_KEY,
            isDark
                ? "dark"
                : "light"
        );


        updateThemeIcons(
            isDark
        );


        setTimeout(
            renderAttendanceChart,
            50
        );

    }


    function setupTheme() {

        applyTheme();


        const themeToggle =
            document.getElementById(
                "themeToggle"
            );


        if (
            themeToggle &&
            !themeToggle.dataset.themeReady
        ) {

            themeToggle.addEventListener(
                "click",
                toggleTheme
            );


            themeToggle.dataset.themeReady =
                "true";

        }

    }


    // =========================================
    // MOBILE MENU
    // =========================================

    function setupMobileMenu() {

        const button =
            document.querySelector(
                ".mobile-menu"
            );


        const sidebar =
            document.querySelector(
                ".sidebar"
            );


        if (
            !button ||
            !sidebar
        ) {

            return;

        }


        button.addEventListener(
            "click",
            function () {

                sidebar.classList.toggle(
                    "open"
                );

            }
        );

    }


    // =========================================
    // INITIALIZE
    // =========================================

    function initializeDashboard() {

        updateDate();

        updateClock();

        updateDashboardStats();

        renderRecentAttendance();

        renderRecentAuditLogs();

        renderAttendanceChart();

        setupDashboardButtons();

        setupPeriodSelect();

        setupMobileMenu();

    }


    // =========================================
    // START
    // =========================================

    initializeDashboard();


    // =========================================
    // AUTO REFRESH
    // =========================================

    setInterval(
        function () {

            updateDashboardStats();

            renderRecentAttendance();

            renderRecentAuditLogs();

            renderAttendanceChart();

        },
        60000
    );

});