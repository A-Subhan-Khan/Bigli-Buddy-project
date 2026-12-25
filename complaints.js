
/* ==========================================
   STEP 11 - COMPLAINT MANAGEMENT ENGINE
========================================== */

(function () {

    // ======================================
    // 1. GET HTML ELEMENTS
    // ======================================

    const complaintForm =
        document.getElementById("complaintForm");

    const complaintName =
        document.getElementById("complaintName");

    const complaintArea =
        document.getElementById("complaintArea");

    const complaintCategory =
        document.getElementById("complaintCategory");

    const complaintDescription =
        document.getElementById("complaintDescription");

    const formFeedback =
        document.getElementById("complaintFormFeedback");


    // GENERATED ID ELEMENTS

    const generatedIdBox =
        document.getElementById("generatedIdBox");

    const generatedComplaintId =
        document.getElementById("generatedComplaintId");

    const copyComplaintId =
        document.getElementById("copyComplaintId");


    // TRACKING ELEMENTS

    const trackForm =
        document.getElementById("trackComplaintForm");

    const trackComplaintId =
        document.getElementById("trackComplaintId");

    const trackResult =
        document.getElementById("trackComplaintResult");


    // DASHBOARD ELEMENTS

    const totalComplaints =
        document.getElementById("totalComplaints");

    const pendingComplaints =
        document.getElementById("pendingComplaints");

    const progressComplaints =
        document.getElementById("progressComplaints");

    const resolvedComplaints =
        document.getElementById("resolvedComplaints");


    // HISTORY ELEMENTS

    const complaintsList =
        document.getElementById("myComplaintsList");

    const statusFilter =
        document.getElementById("complaintStatusFilter");

    const clearComplaints =
        document.getElementById("clearComplaints");


    // FOOTER

    const footerYear =
        document.getElementById("complaintFooterYear");


    // CHECK REQUIRED ELEMENTS

    if (
        !complaintForm ||
        !trackForm ||
        !complaintsList ||
        !trackResult
    ) {
        return;
    }


    // ======================================
    // 2. STORAGE SETTINGS
    // ======================================

    const STORAGE_KEY =
        "bijliBuddyComplaintRecordsV1";

    const MAX_COMPLAINTS = 200;


    const validStatuses = [
        "Pending",
        "In Progress",
        "Resolved"
    ];


    const validAreas = [
        "Gulshan-e-Iqbal",
        "North Nazimabad",
        "Federal B Area",
        "Gulistan-e-Jauhar",
        "Saddar",
        "DHA",
        "Malir",
        "Korangi",
        "Nazimabad",
        "Orangi Town",
        "Landhi",
        "Shah Faisal Colony",
        "PECHS"
    ];


    const validCategories = [
        "Electricity Outage",
        "Low Voltage",
        "High Voltage",
        "Meter Issue",
        "Billing Problem",
        "Other Issue"
    ];


    let lastTrackedId = "";


    // ======================================
    // 3. CREATE SAFE TEXT ELEMENTS
    // ======================================

    function createTextElement(tag, className, text) {

        const element = document.createElement(tag);

        element.className = className;

        element.textContent = text;

        return element;

    }


    // ======================================
    // 4. LOAD SAVED COMPLAINTS
    // ======================================

    function loadComplaints() {

        try {

            const savedData =
                localStorage.getItem(STORAGE_KEY);

            if (!savedData) {
                return [];
            }


            const records = JSON.parse(savedData);

            if (!Array.isArray(records)) {
                return [];
            }


            // VALIDATE STORED RECORDS

            return records.filter(function(record) {

                return (

                    record &&

                    typeof record.id === "string" &&

                    typeof record.name === "string" &&

                    validAreas.includes(record.area) &&

                    validCategories.includes(record.category) &&

                    typeof record.description === "string" &&

                    validStatuses.includes(record.status) &&

                    typeof record.createdAt === "string" &&

                    !Number.isNaN(
                        new Date(record.createdAt).getTime()
                    )

                );

            }).slice(0, MAX_COMPLAINTS);

        } catch (error) {

            console.error(
                "Complaint storage could not be read:",
                error
            );

            return [];

        }

    }


    // ======================================
    // 5. SAVE COMPLAINTS
    // ======================================

    function saveComplaints(records) {

        try {

            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(records.slice(0, MAX_COMPLAINTS))
            );

            return true;

        } catch (error) {

            console.error(
                "Complaint storage could not be saved:",
                error
            );

            return false;

        }

    }


    // ======================================
    // 6. GENERATE UNIQUE COMPLAINT ID
    // ======================================

    function generateComplaintId(records) {

        const existingIds = new Set(
            records.map(function(record) {
                return record.id;
            })
        );


        const year = new Date().getFullYear();

        let complaintId = "";


        // TRY TO GENERATE A UNIQUE ID

        do {

            let randomPart;

            if (
                window.crypto &&
                typeof window.crypto.randomUUID === "function"
            ) {

                randomPart = window.crypto
                    .randomUUID()
                    .replace(/-/g, "")
                    .slice(0, 6)
                    .toUpperCase();

            } else {

                randomPart = Math.random()
                    .toString(36)
                    .slice(2, 8)
                    .toUpperCase();

            }


            complaintId =
                "BB-" + year + "-" + randomPart;

        } while (existingIds.has(complaintId));


        return complaintId;

    }


    // ======================================
    // 7. DATE FORMATTER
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
    // 8. FORM FEEDBACK
    // ======================================

    function showFormFeedback(message, type) {

        formFeedback.textContent = message;

        formFeedback.className =
            "complaint-feedback " + type;

    }


    // ======================================
    // 9. UPDATE DASHBOARD STATISTICS
    // ======================================

    function updateStatistics() {

        const records = loadComplaints();


        const pending = records.filter(function(record) {

            return record.status === "Pending";

        }).length;


        const inProgress = records.filter(function(record) {

            return record.status === "In Progress";

        }).length;


        const resolved = records.filter(function(record) {

            return record.status === "Resolved";

        }).length;


        totalComplaints.textContent = records.length;

        pendingComplaints.textContent = pending;

        progressComplaints.textContent = inProgress;

        resolvedComplaints.textContent = resolved;

        clearComplaints.disabled = records.length === 0;

    }


    // ======================================
    // 10. STATUS CLASS
    // ======================================

    function getStatusClass(status) {

        if (status === "In Progress") {
            return "status-progress";
        }

        if (status === "Resolved") {
            return "status-resolved";
        }

        return "status-pending";

    }


    // ======================================
    // 11. SHOW TRACKING MESSAGE
    // ======================================

    function showTrackMessage(title, message) {

        trackResult.innerHTML = "";


        const icon = createTextElement(
            "div",
            "track-empty-icon",
            "⌕"
        );


        const heading = createTextElement(
            "h3",
            "",
            title
        );


        const description = createTextElement(
            "p",
            "track-result-feedback",
            message
        );


        trackResult.appendChild(icon);

        trackResult.appendChild(heading);

        trackResult.appendChild(description);

    }


    // ======================================
    // 12. DISPLAY TRACKED COMPLAINT
    // ======================================

    function displayTrackedComplaint(record) {

        trackResult.innerHTML = "";


        const details =
            document.createElement("div");

        details.className = "track-result-details";


        // COMPLAINT ID

        const id = createTextElement(
            "div",
            "track-result-id",
            record.id
        );


        // STATUS BADGE

        const status = createTextElement(
            "span",
            "track-result-status " + getStatusClass(record.status),
            record.status
        );


        // DETAILS ROWS

        const rows = [

            ["Name", record.name],

            ["Area", record.area],

            ["Category", record.category],

            ["Submitted", formatDate(record.createdAt)],

            ["Last Updated", formatDate(record.updatedAt || record.createdAt)]

        ];


        details.appendChild(id);

        details.appendChild(status);


        rows.forEach(function(item) {

            const row = document.createElement("div");

            row.className = "track-result-row";


            const label = createTextElement(
                "span",
                "",
                item[0]
            );


            const value = createTextElement(
                "strong",
                "",
                item[1]
            );


            row.appendChild(label);

            row.appendChild(value);

            details.appendChild(row);

        });


        // DESCRIPTION

        const description = createTextElement(
            "p",
            "track-result-note",
            "Problem details: " + record.description
        );


        const notice = createTextElement(
            "p",
            "track-result-note",
            "This is a locally saved demonstration record. It is not an official utility complaint."
        );


        details.appendChild(description);

        details.appendChild(notice);


        trackResult.appendChild(details);

    }


    // ======================================
    // 13. TRACK COMPLAINT BY ID
    // ======================================

    trackForm.addEventListener("submit", function(event) {

        event.preventDefault();


        const searchId =
            trackComplaintId.value.trim().toUpperCase();


        if (!searchId) {

            trackComplaintId.focus();

            return;

        }


        const records = loadComplaints();


        const foundComplaint = records.find(function(record) {

            return record.id.toUpperCase() === searchId;

        });


        if (!foundComplaint) {

            showTrackMessage(
                "Complaint Record Not Found",
                "This ID was not found in this browser's saved records. Check the ID and try again."
            );

            return;

        }


        lastTrackedId = foundComplaint.id;

        displayTrackedComplaint(foundComplaint);

    });


    // ======================================
    // 14. CREATE NEW COMPLAINT
    // ======================================

    complaintForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // VALIDATE FORM

        if (!complaintForm.reportValidity()) {
            return;
        }


        // GET INPUT VALUES

        const name = complaintName.value.trim();

        const area = complaintArea.value;

        const category = complaintCategory.value;

        const description =
            complaintDescription.value.trim();


        // INPUT VALIDATION

        if (
            name.length < 2 ||
            name.length > 60
        ) {

            showFormFeedback(
                "Please enter a name between 2 and 60 characters.",
                "error"
            );

            return;

        }


        if (!validAreas.includes(area)) {

            showFormFeedback(
                "Please select a valid Karachi area.",
                "error"
            );

            return;

        }


        if (!validCategories.includes(category)) {

            showFormFeedback(
                "Please select a valid complaint category.",
                "error"
            );

            return;

        }


        if (
            description.length < 15 ||
            description.length > 500
        ) {

            showFormFeedback(
                "Problem details must contain 15 to 500 characters.",
                "error"
            );

            return;

        }


        // CHECK STORAGE LIMIT

        const records = loadComplaints();

        if (records.length >= MAX_COMPLAINTS) {

            showFormFeedback(
                "The demo has reached its 200 complaint record limit. Please delete older test records first.",
                "error"
            );

            return;

        }


        // GENERATE ID

        const complaintId =
            generateComplaintId(records);


        // CREATE RECORD

        const newComplaint = {

            id: complaintId,

            name: name,

            area: area,

            category: category,

            description: description,

            status: "Pending",

            createdAt: new Date().toISOString(),

            updatedAt: new Date().toISOString()

        };


        // SAVE RECORD

        const updatedRecords = [
            newComplaint,
            ...records
        ];


        const saved = saveComplaints(updatedRecords);


        if (!saved) {

            showFormFeedback(
                "Unable to save the complaint. Browser storage may be unavailable or full.",
                "error"
            );

            return;

        }


        // RESET TRACKING ID

        lastTrackedId = complaintId;

        trackComplaintId.value = complaintId;


        // SHOW SUCCESS

        showFormFeedback(
            "Your complaint record has been created successfully.",
            "success"
        );


        // DISPLAY GENERATED ID

        generatedComplaintId.textContent =
            complaintId;

        generatedIdBox.hidden = false;


        // RESET INPUT FORM

        complaintForm.reset();


        // UPDATE PAGE

        updateStatistics();

        renderComplaints();


        // SHOW NEW COMPLAINT IN TRACKING

        displayTrackedComplaint(newComplaint);


        // SHOW SUCCESS BOX

        generatedIdBox.scrollIntoView({

            behavior: "smooth",

            block: "nearest"

        });

    });


    // ======================================
    // 15. COPY COMPLAINT ID
    // ======================================

    copyComplaintId.addEventListener("click", async function() {

        const complaintId =
            generatedComplaintId.textContent.trim();


        if (!complaintId) {
            return;
        }


        try {

            await navigator.clipboard.writeText(complaintId);

            copyComplaintId.textContent =
                "Copied Successfully ✓";

        } catch (error) {

            copyComplaintId.textContent =
                "Select ID and Copy Manually";

        }

    });


    // ======================================
    // 16. RENDER COMPLAINT HISTORY
    // ======================================

    function renderComplaints() {

        complaintsList.innerHTML = "";


        const records = loadComplaints();

        const selectedStatus = statusFilter.value;


        // FILTER RECORDS

        let filteredRecords = records;

        if (selectedStatus !== "all") {

            filteredRecords = records.filter(function(record) {

                return record.status === selectedStatus;

            });

        }


        // SORT NEWEST FIRST

        filteredRecords.sort(function(a, b) {

            return new Date(b.createdAt) -
                   new Date(a.createdAt);

        });


        // EMPTY STATE

        if (filteredRecords.length === 0) {

            const empty = document.createElement("div");

            empty.className = "complaint-history-empty";


            const icon = createTextElement(
                "div",
                "",
                "▤"
            );


            const heading = createTextElement(
                "h3",
                "",
                selectedStatus === "all"
                    ? "No Complaints Yet"
                    : "No " + selectedStatus + " Complaints"
            );


            const description = createTextElement(
                "p",
                "",
                "Saved complaint records matching this selection will appear here."
            );


            empty.appendChild(icon);

            empty.appendChild(heading);

            empty.appendChild(description);

            complaintsList.appendChild(empty);

            return;

        }


        // CREATE INDIVIDUAL CARDS

        filteredRecords.forEach(function(record) {

            const card = document.createElement("article");

            card.className = "complaint-history-card";

            card.dataset.complaintId = record.id;


            // TOP ROW

            const top = document.createElement("div");

            top.className = "history-card-top";


            const titleGroup = document.createElement("div");


            const category = createTextElement(
                "h3",
                "history-card-category",
                record.category
            );


            const id = createTextElement(
                "p",
                "history-card-id",
                record.id
            );


            titleGroup.appendChild(category);

            titleGroup.appendChild(id);


            const statusBadge = createTextElement(
                "span",
                "history-status-badge " + getStatusClass(record.status),
                record.status
            );


            top.appendChild(titleGroup);

            top.appendChild(statusBadge);


            // DESCRIPTION

            const description = createTextElement(
                "p",
                "history-card-description",
                record.description
            );


            // META INFORMATION

            const meta = document.createElement("div");

            meta.className = "history-card-meta";


            const location = createTextElement(
                "span",
                "",
                "Area: " + record.area
            );


            const date = createTextElement(
                "span",
                "",
                formatDate(record.createdAt)
            );


            meta.appendChild(location);

            meta.appendChild(date);


            // STATUS DEMO CONTROLS

            const controls = document.createElement("div");

            controls.className = "demo-status-controls";


            const label = createTextElement(
                "label",
                "demo-status-label",
                "DEMO WORKFLOW STATUS"
            );


            const select = document.createElement("select");

            select.className = "demo-status-select";

            select.dataset.complaintId = record.id;

            select.setAttribute(
                "aria-label",
                "Select demo status for " + record.id
            );


            validStatuses.forEach(function(statusValue) {

                const option =
                    document.createElement("option");

                option.value = statusValue;

                option.textContent = statusValue;

                if (record.status === statusValue) {

                    option.selected = true;

                }

                select.appendChild(option);

            });


            const updateButton =
                document.createElement("button");

            updateButton.type = "button";

            updateButton.className = "save-demo-status";

            updateButton.dataset.updateId = record.id;

            updateButton.textContent =
                "Update Demo Status";


            controls.appendChild(label);

            controls.appendChild(select);

            controls.appendChild(updateButton);


            // DELETE BUTTON

            const deleteButton =
                document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "delete-complaint-button";

            deleteButton.dataset.deleteId = record.id;

            deleteButton.textContent = "Delete Record";


            // COMBINE CARD

            card.appendChild(top);

            card.appendChild(description);

            card.appendChild(meta);

            card.appendChild(controls);

            card.appendChild(deleteButton);


            complaintsList.appendChild(card);

        });

    }


    // ======================================
    // 17. FILTER COMPLAINTS
    // ======================================

    statusFilter.addEventListener("change", function() {

        renderComplaints();

    });


    // ======================================
    // 18. UPDATE DEMO STATUS
    // ======================================

    complaintsList.addEventListener("click", function(event) {

        const updateButton =
            event.target.closest(".save-demo-status");


        if (!updateButton) {
            return;
        }


        const complaintId =
            updateButton.dataset.updateId;


        const card =
            updateButton.closest(".complaint-history-card");


        const select =
            card.querySelector(".demo-status-select");


        const newStatus = select.value;


        if (!validStatuses.includes(newStatus)) {
            return;
        }


        const records = loadComplaints();


        const index = records.findIndex(function(record) {

            return record.id === complaintId;

        });


        if (index === -1) {
            return;
        }


        // UPDATE STATUS AND TIMESTAMP

        records[index].status = newStatus;

        records[index].updatedAt =
            new Date().toISOString();


        const saved = saveComplaints(records);


        if (!saved) {

            window.alert(
                "Unable to update the complaint record."
            );

            return;

        }


        // UPDATE DASHBOARD AND HISTORY

        updateStatistics();

        renderComplaints();


        // UPDATE CURRENT TRACKED COMPLAINT

        if (lastTrackedId === complaintId) {

            displayTrackedComplaint(records[index]);

        }

    });


    // ======================================
    // 19. DELETE INDIVIDUAL COMPLAINT
    // ======================================

    complaintsList.addEventListener("click", function(event) {

        const deleteButton =
            event.target.closest(".delete-complaint-button");


        if (!deleteButton) {
            return;
        }


        const complaintId =
            deleteButton.dataset.deleteId;


        const confirmed = window.confirm(
            "Do you want to delete this saved complaint record?"
        );


        if (!confirmed) {
            return;
        }


        const updatedRecords =
            loadComplaints().filter(function(record) {

                return record.id !== complaintId;

            });


        const saved = saveComplaints(updatedRecords);


        if (!saved) {

            window.alert(
                "Unable to delete this complaint."
            );

            return;

        }


        // CLEAR TRACKING RESULT IF DELETED

        if (lastTrackedId === complaintId) {

            lastTrackedId = "";

            trackComplaintId.value = "";

            showTrackMessage(
                "Complaint Record Deleted",
                "This record has been removed from this browser."
            );

        }


        updateStatistics();

        renderComplaints();

    });


    // ======================================
    // 20. CLEAR ALL COMPLAINTS
    // ======================================

    clearComplaints.addEventListener("click", function() {

        const records = loadComplaints();

        if (records.length === 0) {
            return;
        }


        const confirmed = window.confirm(
            "Are you sure you want to permanently delete all complaint records saved in this browser?"
        );


        if (!confirmed) {
            return;
        }


        const saved = saveComplaints([]);


        if (!saved) {

            window.alert(
                "Unable to clear complaint records."
            );

            return;

        }


        // RESET TRACKING

        lastTrackedId = "";

        trackComplaintId.value = "";


        showTrackMessage(
            "No Saved Complaints",
            "All complaint records have been cleared from this browser."
        );


        updateStatistics();

        renderComplaints();

    });


    // ======================================
    // 21. DYNAMIC FOOTER YEAR
    // ======================================

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }


    // ======================================
    // 22. INITIAL PAGE SETUP
    // ======================================

    updateStatistics();

    renderComplaints();


})();
