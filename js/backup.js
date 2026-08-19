// ============================================
// CAISI ATTEND - BACKUP & RESTORE
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    console.log("Backup System Started");


    // =========================================
    // BUTTON
    // =========================================

    const backupBtn =
        document.getElementById("backupBtn");


    if (!backupBtn) {

        console.warn(
            "Backup button not found."
        );

        return;

    }


    // =========================================
    // STORAGE KEYS
    // =========================================

    const STORAGE_KEYS = {

        employees:
            "CAISI_employees",

        attendance:
            "CAISI_attendance",

        auditLogs:
            "CAISI_audit_logs",

        departments:
            "CAISI_departments",

        settings:
            "CAISI_settings"

    };


    // =========================================
    // GET ALL DATA
    // =========================================

    function getAllData() {

        const data = {

            employees: getStorageData(
                STORAGE_KEYS.employees,
                []
            ),

            attendance: getStorageData(
                STORAGE_KEYS.attendance,
                []
            ),

            auditLogs: getStorageData(
                STORAGE_KEYS.auditLogs,
                []
            ),

            departments: getStorageData(
                STORAGE_KEYS.departments,
                []
            ),

            settings: getStorageData(
                STORAGE_KEYS.settings,
                {}

            ),

            backupInfo: {

                system:
                    "CAISI Attend",

                version:
                    "1.0",

                createdAt:
                    new Date().toISOString()

            }

        };


        return data;

    }


    // =========================================
    // GET LOCAL STORAGE DATA
    // =========================================

    function getStorageData(
        key,
        defaultValue
    ) {

        try {

            const value =
                localStorage.getItem(key);


            if (!value) {

                return defaultValue;

            }


            return JSON.parse(value);

        }

        catch (error) {

            console.error(
                "Error reading:",
                key,
                error
            );


            return defaultValue;

        }

    }


    // =========================================
    // BACKUP
    // =========================================

    function backupData() {

        try {

            const data =
                getAllData();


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


            const date =
                new Date();


            const dateString =
                date
                    .toISOString()
                    .slice(0, 19)
                    .replaceAll(
                        ":",
                        "-"
                    );


            link.href = url;


            link.download =
                `CAISI_Attend_Backup_${dateString}.json`;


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


            alert(
                "Backup created successfully.\n\n" +
                "Your CAISI Attend data has been saved as a JSON file."
            );


            console.log(
                "Backup created:",
                data
            );

        }

        catch (error) {

            console.error(
                "Backup error:",
                error
            );


            alert(
                "Failed to create backup."
            );

        }

    }


    // =========================================
    // RESTORE
    // =========================================

    function restoreData() {

        const confirmed =
            confirm(

                "WARNING!\n\n" +

                "Restoring a backup will replace the current:\n\n" +

                "- Employees\n" +
                "- Attendance\n" +
                "- Audit Logs\n" +
                "- Departments\n" +
                "- Settings\n\n" +

                "Are you sure you want to continue?"

            );


        if (!confirmed) {

            return;

        }


        const fileInput =
            document.createElement(
                "input"
            );


        fileInput.type =
            "file";


        fileInput.accept =
            ".json,application/json";


        fileInput.style.display =
            "none";


        document.body.appendChild(
            fileInput
        );


        fileInput.addEventListener(
            "change",
            function () {

                const file =
                    fileInput.files[0];


                if (!file) {

                    document.body.removeChild(
                        fileInput
                    );

                    return;

                }


                // =================================
                // READ JSON FILE
                // =================================

                const reader =
                    new FileReader();


                reader.onload =
                    function (event) {

                        try {

                            const backup =
                                JSON.parse(
                                    event.target.result
                                );


                            // =================================
                            // VALIDATE BACKUP
                            // =================================

                            if (
                                !backup ||
                                typeof backup !==
                                "object"
                            ) {

                                throw new Error(
                                    "Invalid backup file."
                                );

                            }


                            const validBackup =
                                validateBackup(
                                    backup
                                );


                            if (!validBackup) {

                                alert(

                                    "This JSON file is not a valid CAISI Attend backup."

                                );

                                return;

                            }


                            // =================================
                            // SECOND CONFIRMATION
                            // =================================

                            const secondConfirm =
                                confirm(

                                    "The backup file is valid.\n\n" +

                                    "Do you want to restore it now?"

                                );


                            if (!secondConfirm) {

                                return;

                            }


                            // =================================
                            // RESTORE DATA
                            // =================================

                            restoreStorageData(
                                backup
                            );


                            alert(

                                "Restore completed successfully.\n\n" +

                                "CAISI Attend will now reload."

                            );


                            console.log(
                                "Restore completed:",
                                backup
                            );


                            // =================================
                            // RELOAD
                            // =================================

                            setTimeout(
                                function () {

                                    location.reload();

                                },
                                500
                            );

                        }

                        catch (error) {

                            console.error(
                                "Restore error:",
                                error
                            );


                            alert(

                                "Failed to restore backup.\n\n" +

                                "Please make sure you selected a valid CAISI Attend JSON backup."

                            );

                        }

                    };


                reader.onerror =
                    function () {

                        alert(
                            "Unable to read the selected file."
                        );

                    };


                reader.readAsText(
                    file
                );

            }
        );


        fileInput.click();

    }


    // =========================================
    // VALIDATE BACKUP
    // =========================================

    function validateBackup(
        backup
    ) {

        // At least one of the main
        // CAISI data sections must exist.

        const hasEmployees =
            Array.isArray(
                backup.employees
            );


        const hasAttendance =
            Array.isArray(
                backup.attendance
            );


        const hasAuditLogs =
            Array.isArray(
                backup.auditLogs
            );


        const hasDepartments =
            Array.isArray(
                backup.departments
            );


        const hasSettings =
            backup.settings &&
            typeof backup.settings ===
            "object" &&
            !Array.isArray(
                backup.settings
            );


        return (

            hasEmployees ||

            hasAttendance ||

            hasAuditLogs ||

            hasDepartments ||

            hasSettings

        );

    }


    // =========================================
    // RESTORE LOCAL STORAGE
    // =========================================

    function restoreStorageData(
        backup
    ) {

        // =================================
        // EMPLOYEES
        // =================================

        if (
            Array.isArray(
                backup.employees
            )
        ) {

            localStorage.setItem(

                STORAGE_KEYS.employees,

                JSON.stringify(
                    backup.employees
                )

            );

        }


        // =================================
        // ATTENDANCE
        // =================================

        if (
            Array.isArray(
                backup.attendance
            )
        ) {

            localStorage.setItem(

                STORAGE_KEYS.attendance,

                JSON.stringify(
                    backup.attendance
                )

            );

        }


        // =================================
        // AUDIT LOGS
        // =================================

        if (
            Array.isArray(
                backup.auditLogs
            )
        ) {

            localStorage.setItem(

                STORAGE_KEYS.auditLogs,

                JSON.stringify(
                    backup.auditLogs
                )

            );

        }


        // =================================
        // DEPARTMENTS
        // =================================

        if (
            Array.isArray(
                backup.departments
            )
        ) {

            localStorage.setItem(

                STORAGE_KEYS.departments,

                JSON.stringify(
                    backup.departments
                )

            );

        }


        // =================================
        // SETTINGS
        // =================================

        if (
            backup.settings &&
            typeof backup.settings ===
            "object" &&
            !Array.isArray(
                backup.settings
            )
        ) {

            localStorage.setItem(

                STORAGE_KEYS.settings,

                JSON.stringify(
                    backup.settings
                )

            );

        }

    }


    // =========================================
    // BUTTON MENU
    // =========================================

    backupBtn.addEventListener(
        "click",
        function () {

            const choice =
                prompt(

                    "CAISI Attend - Data Management\n\n" +

                    "1 - Backup Data (JSON)\n" +

                    "2 - Restore Data (JSON)\n" +

                    "3 - Cancel\n\n" +

                    "Enter your choice:"

                );


            // =================================
            // BACKUP
            // =================================

            if (
                choice === "1"
            ) {

                backupData();

                return;

            }


            // =================================
            // RESTORE
            // =================================

            if (
                choice === "2"
            ) {

                restoreData();

                return;

            }


            // =================================
            // CANCEL
            // =================================

            if (
                choice === "3" ||
                choice === null ||
                choice === ""
            ) {

                return;

            }


            // =================================
            // INVALID
            // =================================

            alert(

                "Invalid choice.\n\n" +

                "Please enter:\n" +

                "1 - Backup\n" +

                "2 - Restore\n" +

                "3 - Cancel"

            );

        }
    );


});