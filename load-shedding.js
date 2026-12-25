
/* ==========================================
   STEP 10 - SMART LOAD SHEDDING TRACKER
========================================== */

(function () {

    // ======================================
    // 1. GET HTML ELEMENTS
    // ======================================

    const areaCheckForm =
        document.getElementById("areaCheckForm");

    const areaSelect =
        document.getElementById("areaSelect");

    const areaStatusArea =
        document.getElementById("areaStatusArea");

    const areaStatusBadge =
        document.getElementById("areaStatusBadge");

    const areaStatusTitle =
        document.getElementById("areaStatusTitle");

    const areaStatusDescription =
        document.getElementById("areaStatusDescription");

    const areaReportCount =
        document.getElementById("areaReportCount");

    const areaLastUpdate =
        document.getElementById("areaLastUpdate");


    // REPORT FORM ELEMENTS

    const outageReportForm =
        document.getElementById("outageReportForm");

    const reportAreaSelect =
        document.getElementById("reportAreaSelect");

    const reportType =
        document.getElementById("reportType");

    const reportDetails =
        document.getElementById("reportDetails");

    const reportFeedback =
        document.getElementById("reportFeedback");


    // COMMUNITY REPORT ELEMENTS

    const reportsList =
        document.getElementById("communityReportsList");

    const reportsFilter =
        document.getElementById("reportsFilter");

    const clearReportsButton =
        document.getElementById("clearReports");


    // FOOTER

    const footerYear =
        document.getElementById("outageFooterYear");


    // ======================================
    // 2. CHECK PAGE ELEMENTS
    // ======================================

    if (
        !areaCheckForm ||
        !areaSelect ||
        !outageReportForm ||
        !reportsList
    ) {
        return;
    }


    // ======================================
    // 3. LOCAL STORAGE SETTINGS
    // ======================================

    const STORAGE_KEY =
        "bijliBuddyCommunityReportsV1";

    const MAX_REPORTS = 100;


    // ======================================
    // 4. LOAD SAVED REPORTS
    // ======================================

    function loadReports() {

        try {

            const savedData =
                localStorage.getItem(STORAGE_KEY);

            if (!savedData) {
                return [];
            }

            const parsedData = JSON.parse(savedData);

            if (!Array.isArray(parsedData)) {
                return [];
            }


            // VALIDATE SAVED RECORDS

            return parsedData.filter(function(report) {

                return (
                    report &&
                    typeof report.id === "string" &&
                    typeof report.area === "string" &&
                    typeof report.type === "string" &&
                    typeof report.createdAt === "string"
                );

            });

        } catch (error) {

            console.error("Unable to read reports:", error);

            return [];

        }

    }


    // ======================================
    // 5. SAVE REPORTS
    // ======================================

    function saveReports(reports) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(reports.slice(0, MAX_REPORTS))
            );

            return true;

        } catch (error) {

            console.error("Unable to save reports:", error);

            return false;

        }

    }


    // ======================================
    // 6. FORMAT DATE AND TIME
    // ======================================

    function formatDate(dateValue) {

        const date = new Date(dateValue);

        if (Number.isNaN(date.getTime())) {
            return "Date unavailable";
        }

        return new Intl.DateTimeFormat("en-PK", {

            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit"

        }).format(date);

    }


    // ======================================
    // 7. CREATE SAFE TEXT ELEMENTS
    // ======================================

    function createTextElement(tag, className, text) {

        const element = document.createElement(tag);

        element.className = className;

        element.textContent = text;

        return element;

    }


    // ======================================
    // 8. UPDATE SELECTED AREA STATUS
    // ======================================

    function updateAreaStatus(area) {

        if (!area) {
            return;
        }


        // GET REPORTS FOR SELECTED AREA

        const areaReports = loadReports()

            .filter(function(report) {

                return report.area === area;

            })

            .sort(function(a, b) {

                return new Date(b.createdAt) -
                       new Date(a.createdAt);

            });


        // DISPLAY AREA NAME

        areaStatusArea.textContent = area;

        areaReportCount.textContent = areaReports.length;

        areaStatusBadge.className =
            "area-status-badge status-unknown";


        // NO REPORTS AVAILABLE

        if (areaReports.length === 0) {

            areaStatusBadge.textContent =
                "No Recent Reports";

            areaStatusTitle.textContent =
                "No Community Reports Yet";

            areaStatusDescription.textContent =
                "No community reports have been saved for " +
                area +
                " on this browser. This does not confirm that " +
                "electricity is available in the area.";

            areaLastUpdate.textContent =
                "Not available";

            return;

        }


        // GET LATEST REPORT

        const latestReport = areaReports[0];

        areaLastUpdate.textContent =
            formatDate(latestReport.createdAt);


        // ==================================
        // OUTAGE REPORT
        // ==================================

        if (latestReport.type === "outage") {

            areaStatusBadge.className =
                "area-status-badge status-warning";

            areaStatusBadge.textContent =
                "Community Report";

            areaStatusTitle.textContent =
                "Power Outage Reported by a User";

            areaStatusDescription.textContent =
                "A community member submitted an electricity " +
                "outage report for " +
                area +
                ". This report is unverified and is not an " +
                "official power outage confirmation.";

        }


        // ==================================
        // RESTORATION REPORT
        // ==================================

        else if (latestReport.type === "restored") {

            areaStatusBadge.className =
                "area-status-badge status-restored";

            areaStatusBadge.textContent =
                "Unverified Update";

            areaStatusTitle.textContent =
                "Power Restoration Report Submitted";

            areaStatusDescription.textContent =
                "A community member reported that electricity " +
                "has been restored in " +
                area +
                ". This update has not been officially verified.";

        }


        // ==================================
        // VOLTAGE ISSUE REPORT
        // ==================================

        else if (latestReport.type === "voltage") {

            areaStatusBadge.className =
                "area-status-badge status-issue";

            areaStatusBadge.textContent =
                "Community Report";

            areaStatusTitle.textContent =
                "Voltage Issue Reported";

            areaStatusDescription.textContent =
                "A community member reported a voltage-related " +
                "issue in " +
                area +
                ". This information is unverified.";

        }


        else {

            areaStatusBadge.textContent =
                "Unclassified Report";

            areaStatusTitle.textContent =
                "Community Report Available";

            areaStatusDescription.textContent =
                "A community report has been saved for " + area + ".";

        }

    }


    // ======================================
    // 9. CHECK AREA FORM
    // ======================================

    areaCheckForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const selectedArea = areaSelect.value;

        if (!selectedArea) {

            areaSelect.focus();

            return;

        }


        // UPDATE STATUS

        updateAreaStatus(selectedArea);


        // SYNC REPORT FILTER

        if (reportsFilter) {

            reportsFilter.value = selectedArea;

            renderReports(selectedArea);

        }


        // SCROLL TO STATUS

        document.getElementById("areaStatusPanel")
            .scrollIntoView({

                behavior: "smooth",

                block: "nearest"

            });

    });


    // ======================================
    // 10. GET REPORT TYPE INFORMATION
    // ======================================

    function getReportTypeInfo(type) {

        const types = {

            outage: {
                label: "Electricity Outage",
                className: "report-type-outage"
            },

            restored: {
                label: "Electricity Restored",
                className: "report-type-restored"
            },

            voltage: {
                label: "Voltage Issue",
                className: "report-type-voltage"
            }

        };

        return types[type] || {

            label: "Community Report",
            className: "report-type-outage"

        };

    }


    // ======================================
    // 11. RENDER COMMUNITY REPORTS
    // ======================================

    function renderReports(filterArea) {

        reportsList.innerHTML = "";

        const allReports = loadReports();

        let filteredReports = allReports;


        // APPLY AREA FILTER

        if (filterArea && filterArea !== "all") {

            filteredReports = allReports.filter(function(report) {

                return report.area === filterArea;

            });

        }


        // SORT NEWEST FIRST

        filteredReports.sort(function(a, b) {

            return new Date(b.createdAt) -
                   new Date(a.createdAt);

        });


        // CLEAR BUTTON STATE

        if (clearReportsButton) {

            clearReportsButton.disabled =
                allReports.length === 0;

        }


        // ==================================
        // EMPTY STATE
        // ==================================

        if (filteredReports.length === 0) {

            const emptyState =
                document.createElement("div");

            emptyState.className = "reports-empty-state";


            const icon =
                createTextElement("div", "", "⚡");

            const heading =
                createTextElement(
                    "h3",
                    "",
                    "No Community Reports Yet"
                );

            const description =
                createTextElement(
                    "p",
                    "",
                    filterArea && filterArea !== "all"
                        ? "No saved reports found for " +
                          filterArea +
                          " on this browser."
                        : "Submitted community reports will appear here."
                );


            emptyState.appendChild(icon);

            emptyState.appendChild(heading);

            emptyState.appendChild(description);

            reportsList.appendChild(emptyState);

            return;

        }


        // ==================================
        // CREATE REPORT CARDS
        // ==================================

        filteredReports.forEach(function(report) {

            const card =
                document.createElement("article");

            card.className = "community-report-item";


            // TOP ROW

            const top =
                document.createElement("div");

            top.className = "report-item-top";


            const location =
                createTextElement(
                    "h3",
                    "report-item-location",
                    report.area
                );


            const typeInfo =
                getReportTypeInfo(report.type);


            const typeBadge =
                createTextElement(
                    "span",
                    "report-item-type " + typeInfo.className,
                    typeInfo.label
                );


            top.appendChild(location);

            top.appendChild(typeBadge);


            // DETAILS

            const descriptionText =
                report.details && report.details.trim()
                    ? report.details
                    : "No additional details were provided.";


            const description =
                createTextElement(
                    "p",
                    "report-item-description",
                    descriptionText
                );


            // FOOTER

            const footer =
                document.createElement("div");

            footer.className = "report-item-footer";


            const time =
                createTextElement(
                    "span",
                    "report-item-time",
                    "Submitted: " + formatDate(report.createdAt)
                );


            // DELETE BUTTON

            const deleteButton =
                document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "delete-report-button";

            deleteButton.textContent = "Delete";

            deleteButton.setAttribute(
                "aria-label",
                "Delete report for " + report.area
            );

            deleteButton.dataset.deleteId = report.id;


            footer.appendChild(time);

            footer.appendChild(deleteButton);


            // COMPLETE CARD

            card.appendChild(top);

            card.appendChild(description);

            card.appendChild(footer);

            reportsList.appendChild(card);

        });

    }


    // ======================================
    // 12. SHOW FORM FEEDBACK
    // ======================================

    function showReportFeedback(message, type) {

        if (!reportFeedback) {
            return;
        }

        reportFeedback.textContent = message;

        reportFeedback.className =
            "report-form-feedback " + type;

    }


    // ======================================
    // 13. GENERATE REPORT ID
    // ======================================

    function generateReportId() {

        if (
            window.crypto &&
            typeof window.crypto.randomUUID === "function"
        ) {

            return window.crypto.randomUUID();

        }

        return (
            Date.now().toString(36) +
            Math.random().toString(36).slice(2)
        );

    }


    // ======================================
    // 14. SUBMIT COMMUNITY REPORT
    // ======================================

    outageReportForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // VALIDATE FORM

        if (!outageReportForm.reportValidity()) {
            return;
        }


        // GET FORM VALUES

        const area = reportAreaSelect.value;

        const type = reportType.value;

        const details = reportDetails.value.trim();


        // BASIC VALIDATION

        if (!area || !type) {

            showReportFeedback(
                "Please select your area and issue type.",
                "error"
            );

            return;

        }


        // BUILD REPORT

        const newReport = {

            id: generateReportId(),

            area: area,

            type: type,

            details: details,

            createdAt: new Date().toISOString()

        };


        // SAVE REPORT

        const currentReports = loadReports();

        const updatedReports = [
            newReport,
            ...currentReports
        ].slice(0, MAX_REPORTS);


        const saved = saveReports(updatedReports);


        if (!saved) {

            showReportFeedback(
                "Unable to save your report. Browser storage may be unavailable or full.",
                "error"
            );

            return;

        }


        // UPDATE PAGE

        areaSelect.value = area;

        if (reportsFilter) {

            reportsFilter.value = area;

        }


        updateAreaStatus(area);

        renderReports(area);


        // SHOW SUCCESS MESSAGE

        showReportFeedback(
            "Your community report has been saved in this browser. It has not been sent to K-Electric.",
            "success"
        );


        // RESET REPORT FORM

        outageReportForm.reset();


        // SCROLL TO RECENT REPORT

        document.getElementById("areaStatusPanel")
            .scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

    });


    // ======================================
    // 15. FILTER REPORTS
    // ======================================

    if (reportsFilter) {

        reportsFilter.addEventListener("change", function() {

            renderReports(reportsFilter.value);

        });

    }


    // ======================================
    // 16. DELETE SINGLE REPORT
    // ======================================

    reportsList.addEventListener("click", function(event) {

        const deleteButton =
            event.target.closest(".delete-report-button");


        if (!deleteButton) {
            return;
        }


        const reportId =
            deleteButton.dataset.deleteId;


        if (!reportId) {
            return;
        }


        const confirmed = window.confirm(
            "Do you want to delete this saved community report?"
        );


        if (!confirmed) {
            return;
        }


        const updatedReports = loadReports().filter(function(report) {

            return report.id !== reportId;

        });


        const saved = saveReports(updatedReports);


        if (!saved) {

            window.alert("Unable to delete this report.");

            return;

        }


        // UPDATE CURRENT AREA

        const selectedArea = areaSelect.value;

        if (selectedArea) {

            updateAreaStatus(selectedArea);

        }


        // REFRESH REPORTS

        renderReports(
            reportsFilter ? reportsFilter.value : "all"
        );

    });


    // ======================================
    // 17. CLEAR ALL SAVED REPORTS
    // ======================================

    if (clearReportsButton) {

        clearReportsButton.addEventListener("click", function() {

            const currentReports = loadReports();

            if (currentReports.length === 0) {
                return;
            }


            const confirmed = window.confirm(
                "This will delete all community reports saved in this browser. Continue?"
            );


            if (!confirmed) {
                return;
            }


            const saved = saveReports([]);

            if (!saved) {

                window.alert("Unable to clear saved reports.");

                return;

            }


            // RESET STATUS

            const selectedArea = areaSelect.value;

            if (selectedArea) {

                updateAreaStatus(selectedArea);

            }


            // REFRESH REPORT LIST

            if (reportsFilter) {

                reportsFilter.value = "all";

            }

            renderReports("all");

        });

    }


    // ======================================
    // 18. DYNAMIC FOOTER YEAR
    // ======================================

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }


    // ======================================
    // 19. INITIAL PAGE SETUP
    // ======================================

    renderReports("all");


    // INITIAL STATUS REMAINS UNCHECKED

    if (areaStatusArea) {

        areaStatusArea.textContent = "Area Status";

    }

})();
