// ============================================
// CAISI ATTEND - LOCAL FILE STORAGE
// BACKUP & RESTORE
// ============================================

const ATTENDIFY_STORAGE = {

    fileHandle: null,

    // =========================================
    // DEFAULT DATA
    // =========================================

    defaultData: {

        employees: [],

        attendance: [],

        auditLogs: [],

        settings: {

            workStartTime: "09:00",

            workEndTime: "17:00",

            gracePeriod: 15

        }

    },


    // =========================================
    // GET LOCAL BACKUP
    // =========================================

    getLocalBackup() {

        try {

            const backup =
                localStorage.getItem(
                    "CAISI_local_backup"
                );

            if (!backup) {

                return structuredClone(
                    this.defaultData
                );

            }

            const data =
                JSON.parse(backup);

            return {

                ...structuredClone(
                    this.defaultData
                ),

                ...data

            };

        }

        catch (error) {

            console.error(
                "Local backup error:",
                error
            );

            return structuredClone(
                this.defaultData
            );

        }

    },


    // =========================================
    // GET CURRENT APPLICATION DATA
    // =========================================

    getCurrentData() {

        let employees = [];
        let attendance = [];
        let auditLogs = [];
        let settings = {
            ...this.defaultData.settings
        };


        // -------------------------------------
        // EMPLOYEES
        // -------------------------------------

        try {

            employees =
                JSON.parse(
                    localStorage.getItem(
                        "CAISI_employees"
                    )
                ) || [];

        }

        catch {

            employees = [];

        }


        // -------------------------------------
        // ATTENDANCE
        // -------------------------------------

        try {

            attendance =
                JSON.parse(
                    localStorage.getItem(
                        "CAISI_attendance"
                    )
                ) || [];

        }

        catch {

            attendance = [];

        }


        // -------------------------------------
        // AUDIT LOGS
        // -------------------------------------

        try {

            auditLogs =
                JSON.parse(
                    localStorage.getItem(
                        "CAISI_audit_logs"
                    )
                ) || [];

        }

        catch {

            auditLogs = [];

        }


        // -------------------------------------
        // SETTINGS
        // -------------------------------------

        try {

            const savedSettings =
                JSON.parse(
                    localStorage.getItem(
                        "CAISI_settings"
                    )
                );


            if (savedSettings) {

                settings = {

                    ...settings,

                    ...savedSettings

                };

            }

        }

        catch {

            settings = {
                ...this.defaultData.settings
            };

        }


        return {

            employees:
                Array.isArray(employees)
                    ? employees
                    : [],

            attendance:
                Array.isArray(attendance)
                    ? attendance
                    : [],

            auditLogs:
                Array.isArray(auditLogs)
                    ? auditLogs
                    : [],

            settings:
                settings

        };

    },


    // =========================================
    // SAVE CURRENT DATA TO LOCAL BACKUP
    // =========================================

    saveLocalBackup() {

        try {

            const data =
                this.getCurrentData();


            localStorage.setItem(

                "CAISI_local_backup",

                JSON.stringify(
                    data
                )

            );


            return true;

        }

        catch (error) {

            console.error(
                "Error creating local backup:",
                error
            );

            return false;

        }

    },


    // =========================================
    // APPLY DATA TO APPLICATION
    // =========================================

    applyData(data) {

        const finalData = {

            ...structuredClone(
                this.defaultData
            ),

            ...data

        };


        // -------------------------------------
        // EMPLOYEES
        // -------------------------------------

        localStorage.setItem(

            "CAISI_employees",

            JSON.stringify(

                Array.isArray(
                    finalData.employees
                )

                    ? finalData.employees

                    : []

            )

        );


        // -------------------------------------
        // ATTENDANCE
        // -------------------------------------

        localStorage.setItem(

            "CAISI_attendance",

            JSON.stringify(

                Array.isArray(
                    finalData.attendance
                )

                    ? finalData.attendance

                    : []

            )

        );


        // -------------------------------------
        // AUDIT LOGS
        // -------------------------------------

        localStorage.setItem(

            "CAISI_audit_logs",

            JSON.stringify(

                Array.isArray(
                    finalData.auditLogs
                )

                    ? finalData.auditLogs

                    : []

            )

        );


        // -------------------------------------
        // SETTINGS
        // -------------------------------------

        localStorage.setItem(

            "CAISI_settings",

            JSON.stringify(

                finalData.settings ||
                this.defaultData.settings

            )

        );


        // -------------------------------------
        // UPDATE LOCAL BACKUP
        // -------------------------------------

        localStorage.setItem(

            "CAISI_local_backup",

            JSON.stringify(
                finalData
            )

        );


        return true;

    },


    // =========================================
    // GET DATA
    // =========================================

    async getData() {

        if (!this.fileHandle) {

            return this.getLocalBackup();

        }


        try {

            const file =
                await this.fileHandle.getFile();


            const text =
                await file.text();


            if (!text.trim()) {

                return structuredClone(
                    this.defaultData
                );

            }


            const data =
                JSON.parse(text);


            return {

                ...structuredClone(
                    this.defaultData
                ),

                ...data

            };

        }

        catch (error) {

            console.error(
                "Error reading data file:",
                error
            );


            return this.getLocalBackup();

        }

    },


    // =========================================
    // SAVE DATA TO FILE
    // =========================================

    async saveData(data) {

        try {

            // ---------------------------------
            // ALWAYS SAVE LOCAL BACKUP
            // ---------------------------------

            localStorage.setItem(

                "CAISI_local_backup",

                JSON.stringify(
                    data
                )

            );


            // ---------------------------------
            // NO FILE SELECTED
            // ---------------------------------

            if (!this.fileHandle) {

                return false;

            }


            // ---------------------------------
            // WRITE FILE
            // ---------------------------------

            const writable =
                await this.fileHandle.createWritable();


            await writable.write(

                JSON.stringify(

                    data,

                    null,

                    4

                )

            );


            await writable.close();


            console.log(
                "CAISI data saved successfully."
            );


            return true;

        }

        catch (error) {

            console.error(
                "Error saving data:",
                error
            );

            return false;

        }

    },


    // =========================================
    // BACKUP
    // =========================================

    async backup() {

        if (
            !("showSaveFilePicker" in window)
        ) {

            alert(
                "Your browser does not support file backup. Please use Google Chrome or Microsoft Edge."
            );

            return false;

        }


        try {

            // ---------------------------------
            // GET CURRENT APPLICATION DATA
            // ---------------------------------

            const data =
                this.getCurrentData();


            // ---------------------------------
            // SAVE LOCAL BACKUP FIRST
            // ---------------------------------

            localStorage.setItem(

                "CAISI_local_backup",

                JSON.stringify(
                    data
                )

            );


            // ---------------------------------
            // CREATE / SELECT JSON FILE
            // ---------------------------------

            const handle =
                await window.showSaveFilePicker({

                    suggestedName:
                        "CAISI_Backup.json",

                    types: [

                        {

                            description:
                                "CAISI Backup",

                            accept: {

                                "application/json":
                                    [".json"]

                            }

                        }

                    ]

                });


            this.fileHandle =
                handle;


            // ---------------------------------
            // WRITE DATA
            // ---------------------------------

            const writable =
                await handle.createWritable();


            await writable.write(

                JSON.stringify(

                    data,

                    null,

                    4

                )

            );


            await writable.close();


            // ---------------------------------
            // CONNECTION STATUS
            // ---------------------------------

            localStorage.setItem(

                "CAISI_file_connected",

                "true"

            );


            console.log(
                "CAISI Backup completed."
            );


            return true;

        }

        catch (error) {

            if (
                error.name !==
                "AbortError"
            ) {

                console.error(
                    "Backup error:",
                    error
                );

                alert(
                    "Backup failed."
                );

            }


            return false;

        }

    },


    // =========================================
    // RESTORE
    // =========================================

    async restore() {

        if (
            !("showOpenFilePicker" in window)
        ) {

            alert(
                "Your browser does not support file restore. Please use Google Chrome or Microsoft Edge."
            );

            return false;

        }


        try {

            // ---------------------------------
            // SELECT BACKUP FILE
            // ---------------------------------

            const result =
                await window.showOpenFilePicker({

                    multiple: false,

                    types: [

                        {

                            description:
                                "CAISI Backup",

                            accept: {

                                "application/json":
                                    [".json"]

                            }

                        }

                    ]

                });


            if (
                !result ||
                !result.length
            ) {

                return false;

            }


            const handle =
                result[0];


            // ---------------------------------
            // READ FILE
            // ---------------------------------

            const file =
                await handle.getFile();


            const text =
                await file.text();


            if (!text.trim()) {

                alert(
                    "The selected backup file is empty."
                );

                return false;

            }


            // ---------------------------------
            // PARSE JSON
            // ---------------------------------

            let data;


            try {

                data =
                    JSON.parse(text);

            }

            catch (error) {

                console.error(
                    "Invalid JSON:",
                    error
                );

                alert(
                    "This is not a valid CAISI backup file."
                );

                return false;

            }


            // ---------------------------------
            // VALIDATE BACKUP
            // ---------------------------------

            const isValidBackup =

                data &&

                typeof data === "object" &&

                (

                    Array.isArray(
                        data.employees
                    )

                    ||

                    Array.isArray(
                        data.attendance
                    )

                    ||

                    Array.isArray(
                        data.auditLogs
                    )

                );


            if (!isValidBackup) {

                alert(
                    "Invalid CAISI backup file."
                );

                return false;

            }


            // ---------------------------------
            // CONFIRM RESTORE
            // ---------------------------------

            const confirmed =
                confirm(

                    "Restore this backup?\n\n" +

                    "Current application data will be replaced " +

                    "with the data from the selected file."

                );


            if (!confirmed) {

                return false;

            }


            // ---------------------------------
            // APPLY DATA
            // ---------------------------------

            this.applyData(data);


            // ---------------------------------
            // KEEP FILE HANDLE
            // ---------------------------------

            this.fileHandle =
                handle;


            localStorage.setItem(

                "CAISI_file_connected",

                "true"

            );


            console.log(
                "CAISI Restore completed."
            );


            return true;

        }

        catch (error) {

            if (
                error.name !==
                "AbortError"
            ) {

                console.error(
                    "Restore error:",
                    error
                );

                alert(
                    "Restore failed."
                );

            }


            return false;

        }

    },


    // =========================================
    // SELECT DATA FILE
    // =========================================

    async selectDataFile() {

        return await this.backup();

    },


    // =========================================
    // RESTORE TO FILE
    // =========================================

    async restoreToFile() {

        return await this.restore();

    }

};