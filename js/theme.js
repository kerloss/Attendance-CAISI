// ============================================
// ATTENDIFY - GLOBAL THEME
// ============================================

(function () {

    const SETTINGS_KEY = "CAISI_settings";

    // =========================================
    // GET SAVED THEME
    // =========================================

    function getSavedTheme() {

        try {

            const settings =
                JSON.parse(
                    localStorage.getItem(SETTINGS_KEY)
                );

            if (
                settings &&
                settings.theme
            ) {

                return settings.theme;

            }

        }

        catch (error) {

            console.error(
                "Error loading theme:",
                error
            );

        }

        return "light";

    }


    // =========================================
    // APPLY THEME
    // =========================================

    function applyTheme(theme) {

        if (theme === "dark") {

            document.body.classList.add(
                "dark-mode"
            );

        }

        else {

            document.body.classList.remove(
                "dark-mode"
            );

        }

    }


    // =========================================
    // INITIAL THEME
    // =========================================

    const savedTheme =
        getSavedTheme();


    applyTheme(
        savedTheme
    );


    // =========================================
    // GLOBAL FUNCTION
    // =========================================

    window.applyAttendifyTheme =
        applyTheme;


})();