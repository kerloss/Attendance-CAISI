// ============================================
// ATTENDIFY - REPORTS
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Attendify Reports Started");


    // =========================================
    // STORAGE KEYS
    // =========================================

    const ATTENDANCE_KEY = "CAISI_attendance";
    const EMPLOYEES_KEY = "CAISI_employees";


    // =========================================
    // ELEMENTS
    // =========================================

    const dateFrom = document.getElementById("reportDateFrom");

    const dateTo = document.getElementById("reportDateTo");

    const employeeSelect = document.getElementById("reportEmployee");

    const statusSelect = document.getElementById("reportStatus");

    const applyBtn = document.getElementById("applyReportFilter");

    const resetBtn = document.getElementById("resetReportFilter");

    const printBtn = document.getElementById("printReport");

    const exportBtn = document.getElementById("exportReport");

    const tableBody = document.getElementById("reportsTableBody");


    // =========================================
    // STATISTICS ELEMENTS
    // =========================================

    const reportTotal = document.getElementById("reportTotal");

    const reportPresent = document.getElementById("reportPresent");

    const reportAbsent = document.getElementById("reportAbsent");

    const reportLate = document.getElementById("reportLate");

    const reportHours = document.getElementById("reportHours");


    // =========================================
    // OVERVIEW ELEMENTS
    // =========================================

    const attendancePercentage = document.getElementById("attendancePercentage");

    const legendPresent = document.getElementById("legendPresent");

    const legendAbsent = document.getElementById("legendAbsent");

    const legendLate = document.getElementById("legendLate");


    // =========================================
    // WORKING HOURS
    // =========================================

    const totalWorkingHours = document.getElementById("totalWorkingHours");

    const averageWorkingHours = document.getElementById("averageWorkingHours");

    const reportEmployeesCount = document.getElementById("reportEmployeesCount");


    // =========================================
    // RESULT
    // =========================================

    const reportResultText = document.getElementById("reportResultText");

    const reportVisibleCount = document.getElementById("reportVisibleCount");


    // =========================================
    // DONUT
    // =========================================

    const reportDonut = document.getElementById("reportDonut");


    // =========================================
    // DATA
    // =========================================

    let allAttendance = [];

    let allEmployees = [];

    let filteredAttendance = [];


    // =========================================
    // STORAGE
    // =========================================

    function getStorageData(key) {

        try {
            const data =
                localStorage.getItem(key);

            if (!data) {
                return [];
            }

            const parsed = JSON.parse(data);

            return Array.isArray(parsed)
                ? parsed
                : [];

        } catch (error) {

            console.error("Storage Error:", key, error);

            return [];

        }

    }


    // =========================================
    // LOAD DATA
    // =========================================

    function loadData() {

        allAttendance =getStorageData(ATTENDANCE_KEY);

        allEmployees = getStorageData(EMPLOYEES_KEY);


        /*
            Fallback Attendance Keys
        */

        if (allAttendance.length === 0) {

            const possibleKeys = ["attendanceData","attendance","CAISIAttendance","CAISI_attendance_records"];


            for (const key of possibleKeys) {

                const data = getStorageData(key);


                if (data.length > 0) {

                    allAttendance = data;
                    break;
                }
            }
        }


        /*
            Fallback Employee Keys
        */

        if (allEmployees.length === 0) {

            const possibleEmployeeKeys = ["employees","employeeData","CAISI_employee_data"];


            for (
                const key of possibleEmployeeKeys
            ) {

                const data = getStorageData(key);


                if (data.length > 0) {

                    allEmployees = data;
                    break;
                }

            }

        }


        filteredAttendance = [...allAttendance];


        console.log("Attendance:",allAttendance);

        console.log("Employees:",allEmployees);

    }


    // =========================================
    // INITIALIZE
    // =========================================

    function initialize() {

        loadData();

        populateEmployees();

        setDefaultDates();

        applyFilters();

        updateCurrentDate();

        setupEvents();

    }


    // =========================================
    // EMPLOYEE ID
    // =========================================

    function getEmployeeId(record) {

        return (
            record.employeeId ??
            record.employee_id ??
            record.empId ??
            record.employee?.id ??
            record.employee?.employeeId ??
            "-"
        );

    }

    //This to can add empID under her name change by ID

    function getEmployeeEmpId(record) {

        const employeeId =
            record.employeeId ??
            record.employee_id ??
            record.employee?.id ??
            record.employee?.employeeId;
    
    
        if (!employeeId) {
            return "-";
        }
    
    
        const employee =
            allEmployees.find(function (employee) {
    
                return String(employee.id) === String(employeeId);
    
            });
    
    
        if (!employee) {
            return "-";
        }
    
    
        return employee.code ?? "-";
    
    }


    // =========================================
    // EMPLOYEE NAME
    // =========================================

    function getEmployeeName(record) {

        if (record.employeeName) {
            return record.employeeName;
        }


        if (record.employee) {
            if (typeof record.employee === "string") {
                return record.employee;
            }


            if (typeof record.employee === "object") {
                return (
                    record.employee.name ??
                    record.employee.fullName ??
                    "Unknown Employee"
                );
            }

        }

        const employeeId = getEmployeeId(record);


        const employee = allEmployees.find(
                function (item) {

                    return String(
                        item.id ??
                        item.employeeId
                    ) === String(
                        employeeId
                    );

                }
            );


        if (employee) {

            return getEmployeeDisplayName(
                employee
            );

        }


        return "Unknown Employee";

    }


    // =========================================
    // EMPLOYEE DISPLAY NAME
    // =========================================

    function getEmployeeDisplayName(employee) {

        const fullName =
            `${employee.firstName ?? ""} ${employee.lastName ?? ""}`.trim();


        return (
            employee.name ??
            employee.fullName ??
            fullName ??
            "Unknown Employee"
        );

    }


    // =========================================
    // DATE
    // =========================================

    function getAttendanceDate(record) {

        return (
            record.date ??
            record.attendanceDate ??
            record.workDate ??
            record.day ??
            record.createdAt ??
            null
        );

    }


    // =========================================
    // CHECK IN
    // =========================================

    function getCheckIn(record) {

        return (
            record.checkIn ??
            record.check_in ??
            record.inTime ??
            record.clockIn ??
            record.timeIn ??
            ""
        );

    }


    // =========================================
    // CHECK OUT
    // =========================================

    function getCheckOut(record) {

        return (
            record.checkOut ??
            record.check_out ??
            record.outTime ??
            record.clockOut ??
            record.timeOut ??
            ""
        );

    }


    // =========================================
    // STATUS
    // =========================================
    // IMPORTANT:
    // Reports reads the saved Attendance status.
    // It DOES NOT calculate Late from Check-In.
    // =========================================

    function getStatus(record) {

        const rawStatus = String(record.status ?? record.attendanceStatus ?? "").trim().toLowerCase();


        // =====================================
        // ABSENT
        // =====================================

        if (rawStatus === "absent" ||rawStatus === "absence") {

            return "absent";

        }


        // =====================================
        // LATE
        // =====================================

        if (rawStatus === "late") {

            return "late";

        }


        // =====================================
        // PRESENT
        // =====================================

        if (rawStatus === "present" || rawStatus === "on-time" || rawStatus === "on time" || rawStatus === "ontime") {

            return "present";

        }


        // =====================================
        // OTHER POSSIBLE VALUES
        // =====================================

        if (rawStatus.includes("absent")) {

            return "absent";

        }


        if (rawStatus.includes("late")) {

            return "late";

        }


        if (rawStatus.includes("present")) {

            return "present";

        }


        /*
            Fallback only if old data doesn't
            contain a status.
        */

        const checkIn = getCheckIn(record);

        const checkOut = getCheckOut(record);


        if (!checkIn && !checkOut) {

            return "absent";

        }


        return "present";

    }


    // =========================================
    // TIME PARSER
    // =========================================

    function parseTime(value) {

        if (!value) {
            return null;
        }


        const text =
            String(value)
                .trim()
                .toUpperCase();


        // 09:30 AM

        const twelveHour =
            text.match(
                /^(\d{1,2}):(\d{2})\s*(AM|PM)$/
            );


        if (twelveHour) {

            let hours =
                Number(
                    twelveHour[1]
                );


            const minutes =
                Number(
                    twelveHour[2]
                );


            const period =
                twelveHour[3];


            if (
                period === "PM" &&
                hours !== 12
            ) {

                hours += 12;

            }


            if (
                period === "AM" &&
                hours === 12
            ) {

                hours = 0;

            }


            return {
                hours,
                minutes
            };

        }


        // 09:30

        const twentyFourHour =
            text.match(
                /^(\d{1,2}):(\d{2})$/
            );


        if (twentyFourHour) {

            return {

                hours:
                    Number(
                        twentyFourHour[1]
                    ),

                minutes:
                    Number(
                        twentyFourHour[2]
                    )

            };

        }


        return null;

    }


    // =========================================
    // TIME TO MINUTES
    // =========================================

    function timeToMinutes(value) {

        const time =
            parseTime(value);


        if (!time) {
            return null;
        }


        return (
            time.hours * 60 +
            time.minutes
        );

    }


    // =========================================
    // WORKING MINUTES
    // =========================================

    function getWorkingMinutes(record) {

        /*
            Use already calculated value
            if Attendance has one.
        */

        if (
            typeof record.workingMinutes ===
            "number"
        ) {

            return Math.max(
                0,
                record.workingMinutes
            );

        }


        if (
            typeof record.workMinutes ===
            "number"
        ) {

            return Math.max(
                0,
                record.workMinutes
            );

        }


        const checkIn =
            timeToMinutes(
                getCheckIn(record)
            );


        const checkOut =
            timeToMinutes(
                getCheckOut(record)
            );


        if (
            checkIn === null ||
            checkOut === null
        ) {

            return 0;

        }


        let minutes =
            checkOut - checkIn;


        if (
            minutes < 0
        ) {

            minutes += 1440;

        }


        return Math.max(
            0,
            minutes
        );

    }


    // =========================================
    // FORMAT HOURS
    // =========================================

    function formatHours(minutes) {

        minutes =
            Math.max(
                0,
                Number(minutes) || 0
            );


        const hours =
            Math.floor(
                minutes / 60
            );


        const mins =
            Math.round(
                minutes % 60
            );


        return `${hours}h ${mins}m`;

    }


    // =========================================
    // FORMAT SHORT HOURS
    // =========================================

    function formatShortHours(minutes) {

        const hours =
            Math.floor(
                minutes / 60
            );


        const mins =
            Math.round(
                minutes % 60
            );


        if (
            mins === 0
        ) {

            return `${hours}h`;

        }


        return `${hours}h ${mins}m`;

    }


    // =========================================
    // FORMAT DATE
    // =========================================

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


    // =========================================
    // DATE KEY
    // =========================================

    function dateKey(value) {

        if (!value) {
            return "";
        }


        const text =
            String(value);


        const direct =
            text.match(
                /^\d{4}-\d{2}-\d{2}/
            );


        if (direct) {

            return direct[0];

        }


        const date =
            new Date(value);


        if (
            isNaN(
                date.getTime()
            )
        ) {

            return "";

        }


        const year =
            date.getFullYear();


        const month =
            String(
                date.getMonth() + 1
            ).padStart(
                2,
                "0"
            );


        const day =
            String(
                date.getDate()
            ).padStart(
                2,
                "0"
            );


        return `${year}-${month}-${day}`;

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
            parts[
            parts.length - 1
            ][0]
        ).toUpperCase();

    }


    // =========================================
    // POPULATE EMPLOYEES
    // =========================================

    function populateEmployees() {

        if (!employeeSelect) {
            return;
        }


        let employees =
            [...allEmployees];


        /*
            If employee storage doesn't exist,
            build employee list from attendance.
        */

        if (
            employees.length === 0
        ) {

            const employeeMap =
                new Map();


            allAttendance.forEach(
                function (record) {

                    const id =
                        getEmployeeId(
                            record
                        );


                    const name =
                        getEmployeeName(
                            record
                        );


                    if (
                        id !== "-" &&
                        name !==
                        "Unknown Employee"
                    ) {

                        employeeMap.set(
                            String(id),
                            {
                                id,
                                name
                            }
                        );

                    }

                }
            );


            employees =
                Array.from(
                    employeeMap.values()
                );

        }


        employees.sort(
            function (a, b) {

                return getEmployeeDisplayName(a)
                    .localeCompare(
                        getEmployeeDisplayName(b)
                    );

            }
        );


        employeeSelect.innerHTML = `

            <option value="all">
                All Employees
            </option>

        `;


        employees.forEach(
            function (employee) {

                const option =
                    document.createElement(
                        "option"
                    );


                option.value =
                    employee.id ??
                    employee.employeeId;


                option.textContent =
                    getEmployeeDisplayName(
                        employee
                    );


                employeeSelect.appendChild(
                    option
                );

            }
        );

    }


    // =========================================
    // DEFAULT DATES
    // =========================================

    function setDefaultDates() {

        const now =
            new Date();


        const year =
            now.getFullYear();


        const month =
            String(
                now.getMonth() + 1
            ).padStart(
                2,
                "0"
            );


        const day =
            String(
                now.getDate()
            ).padStart(
                2,
                "0"
            );


        if (
            dateFrom &&
            !dateFrom.value
        ) {

            dateFrom.value =
                `${year}-${month}-01`;

        }


        if (
            dateTo &&
            !dateTo.value
        ) {

            dateTo.value =
                `${year}-${month}-${day}`;

        }

    }


    // =========================================
    // APPLY FILTERS
    // =========================================

    function applyFilters() {

        const from =
            dateFrom?.value ??
            "";


        const to =
            dateTo?.value ??
            "";


        const selectedEmployee =
            employeeSelect?.value ??
            "all";


        const selectedStatus =
            statusSelect?.value ??
            "all";


        filteredAttendance =
            allAttendance.filter(
                function (record) {

                    // =========================
                    // DATE FILTER
                    // =========================

                    const recordDate =
                        dateKey(
                            getAttendanceDate(
                                record
                            )
                        );


                    if (
                        from &&
                        recordDate &&
                        recordDate < from
                    ) {

                        return false;

                    }


                    if (
                        to &&
                        recordDate &&
                        recordDate > to
                    ) {

                        return false;

                    }


                    // =========================
                    // EMPLOYEE FILTER
                    // =========================

                    if (
                        selectedEmployee !==
                        "all"
                    ) {

                        const id =
                            String(
                                getEmployeeId(
                                    record
                                )
                            );


                        if (
                            id !==
                            String(
                                selectedEmployee
                            )
                        ) {

                            return false;

                        }

                    }


                    // =========================
                    // STATUS FILTER
                    // =========================

                    if (
                        selectedStatus !==
                        "all"
                    ) {

                        const status =
                            getStatus(
                                record
                            );


                        if (
                            status !==
                            selectedStatus
                        ) {

                            return false;

                        }

                    }


                    return true;

                }
            );


        /*
            Newest first
        */

        filteredAttendance.sort(
            function (a, b) {

                const dateA =
                    new Date(
                        getAttendanceDate(a)
                    );


                const dateB =
                    new Date(
                        getAttendanceDate(b)
                    );


                return dateB - dateA;

            }
        );


        renderStatistics();

        renderTable();

    }


    // =========================================
    // STATISTICS
    // =========================================

    function renderStatistics() {

        const total = filteredAttendance.length;


        let present = 0;

        let late = 0;

        let absent = 0;

        let totalMinutes = 0;


        const employeeSet =
            new Set();


        filteredAttendance.forEach(
            function (record) {

                /*
                    IMPORTANT:
                    Use exact saved status.
                */

                const status =
                    getStatus(
                        record
                    );


                if (
                    status === "present"
                ) {

                    present++;

                }


                if (
                    status === "late"
                ) {

                    late++;

                }


                if (
                    status === "absent"
                ) {

                    absent++;

                }


                totalMinutes +=
                    getWorkingMinutes(
                        record
                    );


                employeeSet.add(
                    String(
                        getEmployeeId(
                            record
                        )
                    )
                );

            }
        );


        // =====================================
        // MAIN STATISTICS
        // =====================================

        if (reportTotal) {

            reportTotal.textContent =
                total;

        }


        if (reportPresent) {

            reportPresent.textContent =
                present;

        }


        if (reportLate) {

            reportLate.textContent =
                late;

        }


        if (reportAbsent) {

            reportAbsent.textContent =
                absent;

        }


        if (reportHours) {

            reportHours.textContent =
                formatShortHours(
                    totalMinutes
                );

        }


        // =====================================
        // LEGEND
        // =====================================

        if (legendPresent) {

            legendPresent.textContent =
                present;

        }


        if (legendLate) {

            legendLate.textContent =
                late;

        }


        if (legendAbsent) {

            legendAbsent.textContent =
                absent;

        }


        // =====================================
        // ATTENDANCE PERCENTAGE
        // =====================================
        /*
            Attendance Rate:
            Present + Late
            ----------------
                  Total
        */

        const actualPresent =
            present + late;


        const attendanceRate =
            total === 0
                ? 0
                : Math.round(
                    (
                        actualPresent /
                        total
                    ) * 100
                );


        if (
            attendancePercentage
        ) {

            attendancePercentage.textContent =
                `${attendanceRate}%`;

        }


        // =====================================
        // DONUT
        // =====================================

        updateDonut(
            total,
            present,
            late,
            absent
        );


        // =====================================
        // HOURS
        // =====================================

        if (
            totalWorkingHours
        ) {

            totalWorkingHours.textContent =
                formatHours(
                    totalMinutes
                );

        }


        const averageMinutes =
            total === 0
                ? 0
                : Math.round(
                    totalMinutes /
                    total
                );


        if (
            averageWorkingHours
        ) {

            averageWorkingHours.textContent =
                formatHours(
                    averageMinutes
                );

        }


        // =====================================
        // EMPLOYEE COUNT
        // =====================================

        if (
            reportEmployeesCount
        ) {

            reportEmployeesCount.textContent =
                employeeSet.size;

        }

    }


    // =========================================
    // DONUT
    // =========================================

    function updateDonut(
        total,
        present,
        late,
        absent
    ) {

        if (!reportDonut) {
            return;
        }


        if (
            total === 0
        ) {

            reportDonut.style.background =
                `
                conic-gradient(
                    #e2e8f0 0deg,
                    #e2e8f0 360deg
                )
                `;

            return;

        }


        const presentDegrees =
            (
                present /
                total
            ) * 360;


        const lateDegrees =
            (
                late /
                total
            ) * 360;


        const absentDegrees =
            (
                absent /
                total
            ) * 360;


        const presentEnd =
            presentDegrees;


        const lateEnd =
            presentDegrees +
            lateDegrees;


        const absentEnd =
            lateEnd +
            absentDegrees;


        reportDonut.style.background =
            `
            conic-gradient(
                #16a34a 0deg,
                #16a34a ${presentEnd}deg,

                #f59e0b ${presentEnd}deg,
                #f59e0b ${lateEnd}deg,

                #dc2626 ${lateEnd}deg,
                #dc2626 ${absentEnd}deg
            )
            `;

    }


    // =========================================
    // RENDER TABLE
    // =========================================

    function renderTable() {

        if (!tableBody) {
            return;
        }


        if (
            filteredAttendance.length === 0
        ) {

            tableBody.innerHTML = `

                <tr>

                    <td
                        colspan="6"
                        class="report-empty"
                    >

                        <i
                            class="fa-solid fa-chart-column"
                        ></i>

                        <strong>
                            No attendance records
                        </strong>

                        <span>
                            Try changing your filters.
                        </span>

                    </td>

                </tr>

            `;


            updateResultCount();

            return;

        }


        tableBody.innerHTML =
            filteredAttendance
                .map(
                    function (record) {

                        return createTableRow(
                            record
                        );

                    }
                )
                .join("");


        updateResultCount();

    }


    // =========================================
    // CREATE TABLE ROW
    // =========================================

    function createTableRow(record) {

        const name = getEmployeeName(record);


        const employeeId = getEmployeeEmpId(record);


        const date = getAttendanceDate(record);


        const checkIn = getCheckIn(record);


        const checkOut = getCheckOut(record);


        const workingMinutes = getWorkingMinutes(record);


        const status = getStatus(record);


        let statusLabel = "Present";


        let statusClass = "on-time";


        let statusIcon = "fa-user-check";


        if (status === "late") {

            statusLabel = "Late";

            statusClass = "late";

            statusIcon = "fa-clock";

        }


        if (status === "absent") {

            statusLabel = "Absent";

            statusClass = "absent";

            statusIcon = "fa-user-xmark";

        }


        return `

            <tr>

                <td>

                    <div
                        class="report-employee"
                    >

                        <div
                            class="report-avatar"
                        >

                            ${getInitials(
            name
        )}

                        </div>

                        <div>
                            <strong>${escapeHtml(name)}</strong>

                            <span>EMP ID : ${escapeHtml(employeeId)}</span>

                        </div>

                    </div>

                </td>


                <td>

                    ${formatDate(date)}

                </td>


                <td>${escapeHtml(checkIn || "-")}</td>


                <td>${escapeHtml(checkOut || "-")}

                </td>


                <td>

                    <span class="report-hours">${formatHours(workingMinutes)}</span>

                </td>


                <td>

                    <span
                        class="report-status ${statusClass}"
                    >

                        <i
                            class="fa-solid ${statusIcon}"
                        ></i>

                        ${statusLabel}

                    </span>

                </td>

            </tr>

        `;

    }


    // =========================================
    // RESULT COUNT
    // =========================================

    function updateResultCount() {

        if (reportVisibleCount) {

            reportVisibleCount.textContent =
                filteredAttendance.length;

        }


        if (
            reportResultText
        ) {

            const from =
                dateFrom?.value;


            const to =
                dateTo?.value;


            if (
                from &&
                to
            ) {

                reportResultText.textContent =
                    `Showing records from ${from} to ${to}`;

            } else {

                reportResultText.textContent =
                    "Showing attendance records";

            }

        }

    }


    // =========================================
    // RESET FILTERS
    // =========================================

    function resetFilters() {

        if (dateFrom) {
            dateFrom.value = "";
        }
    
        if (dateTo) {
            dateTo.value = "";
        }
    
        if (employeeSelect) {
            employeeSelect.value = "all";
        }
    
        if (statusSelect) {
            statusSelect.value = "all";
        }
    
        setDefaultDates();
    
        applyFilters();
    }

    // =========================================
    // PRINT
    // =========================================

    function printReport() {

        window.print();

    }


    // =========================================
    // EXPORT HTML
    // =========================================

    function exportReport() {

        if (!filteredAttendance || filteredAttendance.length === 0) {
    
            alert("There are no attendance records to export.");
    
            return;
        }

    // IMPORTANT:
    // Export ONLY filtered results

    const dataToExport = [...filteredAttendance];
    
        // =========================================
        // BUILD TABLE
        // =========================================
    
        const rows = dataToExport.map(function (record) {
    
            const name = getEmployeeName(record);
    
            const employeeId = getEmployeeEmpId(record);
    
            const date = formatDate(getAttendanceDate(record));
    
            const checkIn = getCheckIn(record) || "-";
    
            const checkOut = getCheckOut(record) || "-";
    
            const workingHours = formatHours(getWorkingMinutes(record));
    
            const status = getStatus(record);
    
    
            let statusClass = "present";
            let statusLabel = "Present";
    
    
            if (status === "late") {
    
                statusClass = "late";
                statusLabel = "Late";
    
            }
    
    
            if (status === "absent") {
    
                statusClass = "absent";
                statusLabel = "Absent";
    
            }
    
    
            return `
                <tr>
    
                    <td>${escapeHtml(employeeId)}</td>
    
                    <td>${escapeHtml(name)}</td>
    
                    <td>${escapeHtml(date)}</td>
    
                    <td>${escapeHtml(checkIn)}</td>
    
                    <td>${escapeHtml(checkOut)}</td>
    
                    <td>${escapeHtml(workingHours)}</td>
    
                    <td>
                        <span class="status ${statusClass}">
                            ${statusLabel}
                        </span>
                    </td>
    
                </tr>
            `;
    
        }).join("");
    
    
        // =========================================
        // STATISTICS
        // =========================================
    
        let present = 0;
        let late = 0;
        let absent = 0;
        let totalMinutes = 0;
    
    
        dataToExport.forEach(function (record) {
    
            const status = getStatus(record);
    
    
            if (status === "present") {
                present++;
            }
    
    
            if (status === "late") {
                late++;
            }
    
    
            if (status === "absent") {
                absent++;
            }
    
    
            totalMinutes +=
                getWorkingMinutes(record);
    
        });
    
    
        const total = dataToExport.length;
    
    
        const attendanceRate = total === 0 ? 0 : Math.round(((present + late) / total) * 100);
    
    
        // =========================================
        // HTML DOCUMENT
        // =========================================
    
        const html = `
    <!DOCTYPE html>
    
    <html lang="en">
    
    <head>
    
    <meta charset="UTF-8">
    
    <title>Attendify Attendance Report</title>
    
    <style>
    
    body {
        font-family: Arial, sans-serif;
        background: #f5f7fa;
        padding: 30px;
        color: #1e293b;
    }
    
    .container {
        max-width: 1200px;
        margin: auto;
        background: white;
        padding: 30px;
        border-radius: 10px;
    }
    
    h1 {
        margin-bottom: 5px;
    }
    
    .generated {
        color: #64748b;
        margin-bottom: 25px;
    }
    
    .stats {
        display: grid;
        grid-template-columns: repeat(5, 1fr);
        gap: 15px;
        margin-bottom: 30px;
    }
    
    .card {
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        padding: 18px;
        text-align: center;
    }
    
    .card-title {
        color: #64748b;
        font-size: 13px;
        margin-bottom: 8px;
    }
    
    .card-value {
        font-size: 25px;
        font-weight: bold;
    }
    
    .present {
        color: #16a34a;
    }
    
    .late {
        color: #d97706;
    }
    
    .absent {
        color: #dc2626;
    }
    
    .rate {
        color: #2563eb;
    }
    
    table {
        width: 100%;
        border-collapse: collapse;
    }
    
    th {
        background: #f1f5f9;
        padding: 12px;
        text-align: left;
    }
    
    td {
        padding: 12px;
        border-bottom: 1px solid #e2e8f0;
    }
    
    .status {
        font-weight: bold;
    }
    
    .status.present {
        background: #dcfce7;
        padding: 5px 10px;
        border-radius: 15px;
    }
    
    .status.late {
        background: #fef3c7;
        padding: 5px 10px;
        border-radius: 15px;
    }
    
    .status.absent {
        background: #fee2e2;
        padding: 5px 10px;
        border-radius: 15px;
    }
    
    .footer {
        margin-top: 30px;
        text-align: center;
        color: #64748b;
    }
    
    </style>
    
    </head>
    
    <body>
    
    <div class="container">
    
    <h1>
    Attendify Attendance Report
    </h1>
    
    <div class="generated">
    Generated on: ${new Date().toLocaleString()}
    </div>
    
    
    <div class="stats">
    
    
    <div class="card">
    
    <div class="card-title">
    Total
    </div>
    
    <div class="card-value">
    ${total}
    </div>
    
    </div>
    
    
    <div class="card">
    
    <div class="card-title">
    Present
    </div>
    
    <div class="card-value present">
    ${present}
    </div>
    
    </div>
    
    
    <div class="card">
    
    <div class="card-title">
    Late
    </div>
    
    <div class="card-value late">
    ${late}
    </div>
    
    </div>
    
    
    <div class="card">
    
    <div class="card-title">
    Absent
    </div>
    
    <div class="card-value absent">
    ${absent}
    </div>
    
    </div>
    
    
    <div class="card">
    
    <div class="card-title">
    Attendance Rate
    </div>
    
    <div class="card-value rate">
    ${attendanceRate}%
    </div>
    
    </div>
    
    
    </div>
    
    
    <table>
    
    <thead>
    
    <tr>
    
    <th>Employee ID</th>
    <th>Employee</th>
    <th>Date</th>
    <th>Check In</th>
    <th>Check Out</th>
    <th>Working Hours</th>
    <th>Status</th>
    
    </tr>
    
    </thead>
    
    <tbody>
    
    ${rows}
    
    </tbody>
    
    </table>
    
    
    <div class="footer">
    
    Attendify Attendance System
    
    </div>
    
    
    </div>
    
    </body>
    
    </html>
    `;
    
    
        // =========================================
        // CREATE HTML FILE
        // =========================================
    
        const blob =
            new Blob(
                [html],
                {
                    type: "text/html"
                }
            );
    
    
        const url =
            URL.createObjectURL(blob);
    
    
        const link =
            document.createElement("a");
    
    
        link.href = url;
    
        link.download =
            `Attendify_Report_${dateKey(new Date())}.html`;
    
    
        // =========================================
        // DOWNLOAD
        // =========================================
    
        document.body.appendChild(link);
    
        link.click();
    
        document.body.removeChild(link);
    
    
        setTimeout(function () {
    
            URL.revokeObjectURL(url);
    
        }, 1000);
    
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
    // CURRENT DATE
    // =========================================

    function updateCurrentDate() {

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
                    weekday: "short",
                    month: "short",
                    day: "numeric",
                    year: "numeric"
                }
            );

    }


    // =========================================
    // EVENTS
    // =========================================

    function setupEvents() {

        // APPLY FILTER

        if (applyBtn) {
            applyBtn.addEventListener("click",applyFilters);

        }


        // RESET

        if (resetBtn) {

            resetBtn.addEventListener(
                "click",
                resetFilters
            );

        }


        // PRINT

        if (printBtn) {

            printBtn.addEventListener(
                "click",
                printReport
            );

        }


        // EXPORT

        if (exportBtn) {

            exportBtn.addEventListener(
                "click",
                function (event){
                    event.preventDefault();
                    event.stopPropagation();
                    exportReport();
                });

        }

    }


    // =========================================
    // AUTO REFRESH
    // =========================================

    setInterval(
        function () {

            const oldData =
                JSON.stringify(
                    allAttendance
                );


            loadData();


            const newData = JSON.stringify(allAttendance);


            if (oldData !== newData) {
                populateEmployees();
                applyFilters();
            }

        },
        3000
    );


    // =========================================
    // START
    // =========================================

    initialize();

});