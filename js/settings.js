// ============================================
// ATTENDIFY - SETTINGS
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Settings System Started");


    // =====================================
    // STORAGE KEYS
    // =====================================

    const SETTINGS_KEY = "CAISI_settings";

    const EMPLOYEE_KEY = "CAISI_employees";

    const ATTENDANCE_KEY = "CAISI_attendance";

    const AUDIT_KEY = "CAISI_audit_logs";


    // =====================================
    // ELEMENTS
    // =====================================

    const systemName =
        document.getElementById("systemName");

    const companyName =
        document.getElementById("companyName");

    const adminName =
        document.getElementById("adminName");

    const workStartTime =
        document.getElementById("workStartTime");

    const workEndTime =
        document.getElementById("workEndTime");

    const gracePeriod =
        document.getElementById("gracePeriod");

    const theme =
        document.getElementById("theme");

    const saveButton =
        document.getElementById("saveSettings");

    const clearAttendance =
        document.getElementById("clearAttendance");

    const clearAudit =
        document.getElementById("clearAudit");

    const resetSystem =
        document.getElementById("resetSystem");


    // =====================================
    // DEFAULT SETTINGS
    // =====================================

    const defaultSettings = {

        systemName: "Attendify",

        companyName: "Your Company",

        adminName: "Admin User",

        workStartTime: "09:00",

        workEndTime: "17:00",

        gracePeriod: 15,

        theme: "light"

    };


    // =====================================
    // GET SETTINGS
    // =====================================

    function getSettings() {

        try {

            const saved =
                localStorage.getItem(
                    SETTINGS_KEY
                );


            if (!saved) {

                localStorage.setItem(

                    SETTINGS_KEY,

                    JSON.stringify(
                        defaultSettings
                    )

                );

                return {
                    ...defaultSettings
                };

            }


            const data =
                JSON.parse(saved);


            return {

                ...defaultSettings,

                ...data,

                // Make sure grace period
                // is always a number
                gracePeriod:
                    Number.isFinite(
                        Number(data.gracePeriod)
                    )
                        ? Number(data.gracePeriod)
                        : defaultSettings.gracePeriod

            };

        }

        catch (error) {

            console.error(
                "Error loading settings:",
                error
            );

            return {
                ...defaultSettings
            };

        }

    }


    // =====================================
    // GLOBAL GET WORK SETTINGS
    // =====================================
    // attendance.js can use:
    //
    // const settings = getWorkSettings();
    //
    // This makes the grace period dynamic.
    // =====================================

    window.getWorkSettings = function () {

        try {

            const saved =
                localStorage.getItem(
                    SETTINGS_KEY
                );


            if (!saved) {

                return {
                    ...defaultSettings
                };

            }


            const data =
                JSON.parse(saved);


            const settings = {

                ...defaultSettings,

                ...data

            };


            // Always convert grace period
            // to a real number

            const parsedGrace =
                Number(
                    settings.gracePeriod
                );


            settings.gracePeriod =
                Number.isFinite(
                    parsedGrace
                )
                    ? parsedGrace
                    : defaultSettings.gracePeriod;


            return settings;

        }

        catch (error) {

            console.error(
                "Error reading work settings:",
                error
            );


            return {
                ...defaultSettings
            };

        }

    };


    // =====================================
    // SAVE SETTINGS
    // =====================================

    function saveSettings() {

        // =================================
        // GET VALUES
        // =================================

        const enteredGrace =
            Number(
                gracePeriod.value
            );


        // =================================
        // VALIDATE GRACE PERIOD
        // =================================

        let finalGracePeriod =
            enteredGrace;


        if (
            !Number.isFinite(
                finalGracePeriod
            ) ||
            finalGracePeriod < 0
        ) {

            finalGracePeriod =
                defaultSettings.gracePeriod;

        }


        // =================================
        // CREATE SETTINGS
        // =================================

        const settings = {

            systemName:
                systemName
                    ? systemName.value.trim()
                    : defaultSettings.systemName,

            companyName:
                companyName
                    ? companyName.value.trim()
                    : defaultSettings.companyName,

            adminName:
                adminName
                    ? adminName.value.trim()
                    : defaultSettings.adminName,

            workStartTime:
                workStartTime
                    ? workStartTime.value
                    : defaultSettings.workStartTime,

            workEndTime:
                workEndTime
                    ? workEndTime.value
                    : defaultSettings.workEndTime,

            // IMPORTANT:
            // Save as NUMBER
            gracePeriod:
                finalGracePeriod,

            theme:
                theme
                    ? theme.value
                    : defaultSettings.theme

        };


        // =================================
        // SAVE TO LOCAL STORAGE
        // =================================

        localStorage.setItem(

            SETTINGS_KEY,

            JSON.stringify(settings)

        );


        // =================================
        // APPLY THEME
        // =================================

        if (
            typeof window.applyAttendifyTheme ===
            "function"
        ) {

            window.applyAttendifyTheme(
                settings.theme
            );

        }


        // =================================
        // DEBUG
        // =================================

        console.log(
            "Attendify Settings Saved:",
            settings
        );


        console.log(
            "Current Grace Period:",
            settings.gracePeriod,
            "minutes"
        );


        alert(
            `Settings saved successfully.\n\nGrace Period: ${settings.gracePeriod} minutes`
        );

    }


    // =====================================
    // LOAD SETTINGS
    // =====================================

    function loadSettings() {

        const settings =
            getSettings();


        if (systemName) {

            systemName.value =
                settings.systemName;

        }


        if (companyName) {

            companyName.value =
                settings.companyName;

        }


        if (adminName) {

            adminName.value =
                settings.adminName;

        }


        if (workStartTime) {

            workStartTime.value =
                settings.workStartTime;

        }


        if (workEndTime) {

            workEndTime.value =
                settings.workEndTime;

        }


        if (gracePeriod) {

            gracePeriod.value =
                settings.gracePeriod;

        }


        if (theme) {

            theme.value =
                settings.theme;

        }


        // =================================
        // APPLY SAVED THEME
        // =================================

        if (
            typeof window.applyAttendifyTheme ===
            "function"
        ) {

            window.applyAttendifyTheme(
                settings.theme
            );

        }


        // =================================
        // DEBUG
        // =================================

        console.log(
            "Attendify Settings Loaded:",
            settings
        );

    }


    // =====================================
    // CLEAR ATTENDANCE
    // =====================================

    function clearAttendanceData() {

        const confirmed =
            confirm(

                "Are you sure you want to clear ALL attendance records?\n\n" +

                "This action cannot be undone."

            );


        if (!confirmed) {

            return;

        }


        localStorage.removeItem(
            ATTENDANCE_KEY
        );


        alert(
            "All attendance records have been cleared."
        );

    }


    // =====================================
    // CLEAR AUDIT
    // =====================================

    function clearAuditData() {

        const confirmed =
            confirm(

                "Are you sure you want to clear ALL audit logs?\n\n" +

                "This action cannot be undone."

            );


        if (!confirmed) {

            return;

        }


        localStorage.removeItem(
            AUDIT_KEY
        );


        alert(
            "All audit logs have been cleared."
        );

    }


    // =====================================
    // RESET SYSTEM
    // =====================================

    function resetEntireSystem() {

        const confirmed =
            confirm(

                "WARNING!\n\n" +

                "This will delete:\n" +

                "- Employees\n" +

                "- Attendance records\n" +

                "- Audit logs\n" +

                "- Departments\n" +

                "- Settings\n\n" +

                "Are you absolutely sure?"

            );


        if (!confirmed) {

            return;

        }


        const secondConfirm =
            confirm(

                "This action cannot be undone.\n\n" +

                "Continue?"

            );


        if (!secondConfirm) {

            return;

        }


        // =================================
        // DELETE DATA
        // =================================

        localStorage.removeItem(
            EMPLOYEE_KEY
        );


        localStorage.removeItem(
            ATTENDANCE_KEY
        );


        localStorage.removeItem(
            AUDIT_KEY
        );


        localStorage.removeItem(
            "CAISI_departments"
        );


        localStorage.removeItem(
            SETTINGS_KEY
        );


        alert(
            "Attendify has been reset successfully."
        );


        location.reload();

    }


    // =====================================
    // DATE
    // =====================================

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


    // =====================================
    // EVENTS
    // =====================================

    if (saveButton) {

        saveButton.addEventListener(

            "click",

            saveSettings

        );

    }


    if (clearAttendance) {

        clearAttendance.addEventListener(

            "click",

            clearAttendanceData

        );

    }


    if (clearAudit) {

        clearAudit.addEventListener(

            "click",

            clearAuditData

        );

    }


    if (resetSystem) {

        resetSystem.addEventListener(

            "click",

            resetEntireSystem

        );

    }


    // =====================================
    // LIVE THEME CHANGE
    // =====================================

    if (theme) {

        theme.addEventListener(

            "change",

            function () {

                const selectedTheme =
                    theme.value;


                // Get CURRENT settings first

                const settings =
                    getSettings();


                // Update only theme

                settings.theme =
                    selectedTheme;


                // Save

                localStorage.setItem(

                    SETTINGS_KEY,

                    JSON.stringify(settings)

                );


                // Apply immediately

                if (
                    typeof window.applyAttendifyTheme ===
                    "function"
                ) {

                    window.applyAttendifyTheme(
                        selectedTheme
                    );

                }


                console.log(
                    "Theme changed to:",
                    selectedTheme
                );

            }

        );

    }


    // =====================================
    // INITIALIZE
    // =====================================

    loadSettings();

    updateDate();


    // =====================================
    // DEBUG - SHOW CURRENT WORK SETTINGS
    // =====================================

    console.log(
        "Current Work Settings:",
        window.getWorkSettings()
    );

});