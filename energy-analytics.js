
/* ==========================================
   STEP 12 - SMART ENERGY ANALYTICS ENGINE
========================================== */

(function () {

    // ======================================
    // 1. GET HTML ELEMENTS
    // ======================================

    const analyticsForm =
        document.getElementById("analyticsForm");

    const recordMonth =
        document.getElementById("recordMonth");

    const recordUnits =
        document.getElementById("recordUnits");

    const recordRate =
        document.getElementById("recordRate");

    const costPreview =
        document.getElementById("analyticsCostPreview");

    const formFeedback =
        document.getElementById("analyticsFormFeedback");

    const formTitle =
        document.getElementById("analyticsFormTitle");

    const saveButton =
        document.getElementById("analyticsSaveButton");

    const cancelEdit =
        document.getElementById("analyticsCancelEdit");


    // STATISTICS

    const totalUnitsElement =
        document.getElementById("analyticsTotalUnits");

    const averageElement =
        document.getElementById("analyticsAverage");

    const highestElement =
        document.getElementById("analyticsHighest");

    const highestMonthElement =
        document.getElementById("analyticsHighestMonth");

    const expensesElement =
        document.getElementById("analyticsExpenses");


    // CHART

    const chartBars =
        document.getElementById("analyticsChartBars");

    const chartDescription =
        document.getElementById("analyticsChartDescription");

    const chartCount =
        document.getElementById("analyticsChartCount");


    // INSIGHTS

    const insightText =
        document.getElementById("analyticsInsightText");

    const monthlyChange =
        document.getElementById("analyticsMonthlyChange");

    const comparisonText =
        document.getElementById("analyticsComparisonText");


    // TABLE AND HISTORY

    const tableBody =
        document.getElementById("analyticsTableBody");

    const emptyState =
        document.getElementById("analyticsEmptyState");

    const comparisonList =
        document.getElementById("analyticsComparisonList");

    const exportButton =
        document.getElementById("analyticsExport");

    const clearButton =
        document.getElementById("analyticsClear");


    // FOOTER

    const footerYear =
        document.getElementById("analyticsFooterYear");


    // CHECK REQUIRED ELEMENTS

    if (
        !analyticsForm ||
        !recordMonth ||
        !recordUnits ||
        !recordRate ||
        !chartBars ||
        !tableBody
    ) {
        return;
    }


    // ======================================
    // 2. STORAGE SETTINGS
    // ======================================

    const STORAGE_KEY =
        "bijliBuddyEnergyRecordsV1";

    const MAX_RECORDS = 120;

    let editingMonth = null;


    // ======================================
    // 3. NUMBER FORMATTERS
    // ======================================

    const numberFormatter = new Intl.NumberFormat("en-PK", {

        minimumFractionDigits: 0,
        maximumFractionDigits: 2

    });


    const currencyFormatter = new Intl.NumberFormat("en-PK", {

        minimumFractionDigits: 2,
        maximumFractionDigits: 2

    });


    function formatNumber(value) {

        return numberFormatter.format(value);

    }


    function formatRupees(value) {

        return "Rs " + currencyFormatter.format(value);

    }


    // ======================================
    // 4. MONTH FORMATTER
    // ======================================

    function displayMonth(monthValue) {

        if (
            typeof monthValue !== "string" ||
            !/^\d{4}-\d{2}$/.test(monthValue)
        ) {

            return "Unknown Month";

        }


        const date = new Date(monthValue + "-01T12:00:00");


        if (Number.isNaN(date.getTime())) {

            return "Unknown Month";

        }


        return new Intl.DateTimeFormat("en-PK", {

            month: "short",
            year: "numeric"

        }).format(date);

    }


    function fullMonthName(monthValue) {

        const date = new Date(monthValue + "-01T12:00:00");

        return new Intl.DateTimeFormat("en-PK", {

            month: "long",
            year: "numeric"

        }).format(date);

    }


    // ======================================
    // 5. SAFE TEXT ELEMENT
    // ======================================

    function createTextElement(tag, className, text) {

        const element = document.createElement(tag);

        element.className = className;

        element.textContent = text;

        return element;

    }


    // ======================================
    // 6. LOAD SAVED RECORDS
    // ======================================

    function loadRecords() {

        try {

            const savedData =
                localStorage.getItem(STORAGE_KEY);

            if (!savedData) {
                return [];
            }


            const parsed = JSON.parse(savedData);

            if (!Array.isArray(parsed)) {
                return [];
            }


            return parsed.filter(function(record) {

                return (

                    record &&

                    typeof record.month === "string" &&

                    /^\d{4}-(0[1-9]|1[0-2])$/.test(record.month) &&

                    Number.isFinite(record.units) &&

                    record.units > 0 &&

                    Number.isFinite(record.rate) &&

                    record.rate > 0 &&

                    typeof record.updatedAt === "string" &&

                    !Number.isNaN(
                        new Date(record.updatedAt).getTime()
                    )

                );

            }).slice(0, MAX_RECORDS);

        } catch (error) {

            console.error(
                "Unable to load energy records:",
                error
            );

            return [];

        }

    }


    // ======================================
    // 7. SAVE RECORDS
    // ======================================

    function saveRecords(records) {

        try {

            localStorage.setItem(

                STORAGE_KEY,

                JSON.stringify(records.slice(0, MAX_RECORDS))

            );

            return true;

        } catch (error) {

            console.error(
                "Unable to save energy records:",
                error
            );

            return false;

        }

    }


    // ======================================
    // 8. SORT MONTHLY RECORDS
    // ======================================

    function getSortedRecords() {

        return loadRecords().sort(function(a, b) {

            return a.month.localeCompare(b.month);

        });

    }


    // ======================================
    // 9. SHOW FORM FEEDBACK
    // ======================================

    function showFeedback(message, type) {

        formFeedback.textContent = message;

        formFeedback.className =
            "analytics-form-feedback " + type;

    }


    // ======================================
    // 10. UPDATE COST PREVIEW
    // ======================================

    function updateCostPreview() {

        const units = Number(recordUnits.value);

        const rate = Number(recordRate.value);


        if (
            recordUnits.value === "" ||
            recordRate.value === "" ||
            !Number.isFinite(units) ||
            !Number.isFinite(rate) ||
            units <= 0 ||
            rate <= 0
        ) {

            costPreview.textContent = "Rs 0.00";

            return;

        }


        const cost = units * rate;


        if (!Number.isFinite(cost)) {

            costPreview.textContent = "Invalid amount";

            return;

        }


        costPreview.textContent =
            formatRupees(cost);

    }


    recordUnits.addEventListener(
        "input",
        updateCostPreview
    );

    recordRate.addEventListener(
        "input",
        updateCostPreview
    );


    // ======================================
    // 11. GET COMPARISON INFORMATION
    // ======================================

    function getComparison(current, previous) {

        if (!previous) {

            return {

                label: "First record",

                text: "No previous saved month available.",

                className: "analytics-change-same"

            };

        }


        const difference =
            current.units - previous.units;


        const percentage =
            (difference / previous.units) * 100;


        if (Math.abs(difference) < 0.000001) {

            return {

                label: "No Change",

                text: "Consumption remained the same.",

                className: "analytics-change-same"

            };

        }


        if (difference > 0) {

            return {

                label: "+" + formatNumber(percentage) + "%",

                text: "Usage increased by " +
                    formatNumber(percentage) +
                    "% compared with " +
                    fullMonthName(previous.month) + ".",

                className: "analytics-change-up"

            };

        }


        return {

            label: "-" + formatNumber(Math.abs(percentage)) + "%",

            text: "Usage decreased by " +
                formatNumber(Math.abs(percentage)) +
                "% compared with " +
                fullMonthName(previous.month) + ".",

            className: "analytics-change-down"

        };

    }


    // ======================================
    // 12. UPDATE STATISTICS
    // ======================================

    function updateStatistics(records) {

        if (records.length === 0) {

            totalUnitsElement.textContent = "0 kWh";

            averageElement.textContent = "0 kWh";

            highestElement.textContent = "Not Available";

            highestMonthElement.textContent =
                "Add records to compare";

            expensesElement.textContent = "Rs 0.00";

            return;

        }


        // TOTAL UNITS

        const totalUnits = records.reduce(

            function(total, record) {

                return total + record.units;

            },

            0

        );


        // AVERAGE USAGE

        const average =
            totalUnits / records.length;


        // HIGHEST USAGE MONTH

        const highest = records.reduce(

            function(previous, current) {

                return current.units > previous.units
                    ? current
                    : previous;

            }

        );


        // TOTAL ESTIMATED EXPENSES

        const totalExpenses = records.reduce(

            function(total, record) {

                return total + (record.units * record.rate);

            },

            0

        );


        // DISPLAY VALUES

        totalUnitsElement.textContent =
            formatNumber(totalUnits) + " kWh";


        averageElement.textContent =
            formatNumber(average) + " kWh";


        highestElement.textContent =
            formatNumber(highest.units) + " kWh";


        highestMonthElement.textContent =
            fullMonthName(highest.month);


        expensesElement.textContent =
            formatRupees(totalExpenses);

    }


    // ======================================
    // 13. RENDER CONSUMPTION CHART
    // ======================================

    function renderChart(records) {

        chartBars.innerHTML = "";


        if (records.length === 0) {

            const empty = createTextElement(

                "div",

                "analytics-chart-empty",

                "Your monthly consumption chart will appear here after saving records."

            );

            chartBars.appendChild(empty);

            chartDescription.textContent =
                "Add your first monthly record to generate a chart.";

            chartCount.textContent = "0 Records";

            return;

        }


        // SHOW LAST 12 RECORDS

        const chartRecords =
            records.slice(-12);


        const maximumValue = Math.max(

            ...chartRecords.map(function(record) {

                return record.units;

            })

        );


        chartRecords.forEach(function(record) {


            // COLUMN

            const column =
                document.createElement("div");

            column.className = "analytics-bar-column";


            // VALUE

            const value =
                createTextElement(

                    "span",

                    "analytics-bar-value",

                    formatNumber(record.units)

                );


            // TRACK

            const track =
                document.createElement("div");

            track.className = "analytics-bar-track";


            // BAR

            const bar =
                document.createElement("div");

            bar.className = "analytics-bar";


            const height =
                Math.max(

                    5,

                    (record.units / maximumValue) * 100

                );


            bar.style.height = height + "%";


            bar.setAttribute(

                "role",

                "img"

            );

            bar.setAttribute(

                "aria-label",

                fullMonthName(record.month) +
                ": " +
                formatNumber(record.units) +
                " kWh"

            );


            // MONTH LABEL

            const label =
                createTextElement(

                    "span",

                    "analytics-bar-label",

                    displayMonth(record.month)

                );


            // BUILD COLUMN

            track.appendChild(bar);

            column.appendChild(value);

            column.appendChild(track);

            column.appendChild(label);

            chartBars.appendChild(column);

        });


        chartDescription.textContent =
            "Your latest " +
            chartRecords.length +
            " saved monthly electricity records.";


        chartCount.textContent =
            records.length + " Records";

    }


    // ======================================
    // 14. UPDATE SMART INSIGHTS
    // ======================================

    function updateInsights(records) {

        if (records.length === 0) {

            insightText.textContent =
                "Add your monthly electricity records to receive useful consumption insights.";

            monthlyChange.textContent =
                "Waiting for records";

            comparisonText.textContent =
                "Save at least two different months to compare your electricity usage.";

            return;

        }


        // SORTED RECORDS

        const highest = records.reduce(

            function(previous, current) {

                return current.units > previous.units
                    ? current
                    : previous;

            }

        );


        const lowest = records.reduce(

            function(previous, current) {

                return current.units < previous.units
                    ? current
                    : previous;

            }

        );


        // HIGHEST VS LOWEST

        if (records.length === 1) {

            insightText.textContent =
                "You have saved your first monthly record for " +
                fullMonthName(records[0].month) +
                ". Add more months to discover your consumption patterns.";

        } else {

            insightText.textContent =
                "Your highest recorded consumption was in " +
                fullMonthName(highest.month) +
                " with " +
                formatNumber(highest.units) +
                " kWh. Your lowest recorded consumption was in " +
                fullMonthName(lowest.month) +
                " with " +
                formatNumber(lowest.units) +
                " kWh. Compare these periods to understand your usage.";

        }


        // MONTHLY COMPARISON

        if (records.length < 2) {

            monthlyChange.textContent =
                "Waiting for next month";

            comparisonText.textContent =
                "Save one more different month to calculate the change in electricity consumption.";

            return;

        }


        const previous = records[records.length - 2];

        const latest = records[records.length - 1];


        const comparison =
            getComparison(latest, previous);


        monthlyChange.textContent =
            comparison.label;


        monthlyChange.className =
            comparison.className;


        comparisonText.textContent =
            comparison.text;

    }


    // ======================================
    // 15. RENDER DATA TABLE
    // ======================================

    function renderTable(records) {

        tableBody.innerHTML = "";


        emptyState.hidden =
            records.length !== 0;


        if (records.length === 0) {
            return;
        }


        // MAP COMPARISONS

        const comparisonMap = new Map();


        records.forEach(function(record, index) {

            const previous =
                index > 0 ? records[index - 1] : null;


            comparisonMap.set(

                record.month,

                getComparison(record, previous)

            );

        });


        // NEWEST FIRST

        const newestFirst =
            [...records].reverse();


        newestFirst.forEach(function(record) {


            const row =
                document.createElement("tr");


            // MONTH

            const monthCell =
                createTextElement(

                    "td",

                    "",

                    fullMonthName(record.month)

                );


            // UNITS

            const unitsCell =
                createTextElement(

                    "td",

                    "",

                    formatNumber(record.units) + " kWh"

                );


            // RATE

            const rateCell =
                createTextElement(

                    "td",

                    "",

                    formatRupees(record.rate)

                );


            // ESTIMATED COST

            const expenseCell =
                document.createElement("td");


            const expenseStrong =
                createTextElement(

                    "strong",

                    "",

                    formatRupees(record.units * record.rate)

                );


            expenseCell.appendChild(expenseStrong);


            // COMPARISON

            const changeCell =
                document.createElement("td");


            const comparison =
                comparisonMap.get(record.month);


            const changeText =
                createTextElement(

                    "span",

                    comparison.className,

                    comparison.label

                );


            changeCell.appendChild(changeText);


            // ACTIONS

            const actionsCell =
                document.createElement("td");


            const actions =
                document.createElement("div");

            actions.className = "analytics-row-actions";


            const editButton =
                document.createElement("button");

            editButton.type = "button";

            editButton.className = "analytics-edit-button";

            editButton.dataset.editMonth = record.month;

            editButton.textContent = "Edit";


            const deleteButton =
                document.createElement("button");

            deleteButton.type = "button";

            deleteButton.className = "analytics-delete-button";

            deleteButton.dataset.deleteMonth = record.month;

            deleteButton.textContent = "Delete";


            actions.appendChild(editButton);

            actions.appendChild(deleteButton);

            actionsCell.appendChild(actions);


            // APPEND ALL CELLS

            row.appendChild(monthCell);

            row.appendChild(unitsCell);

            row.appendChild(rateCell);

            row.appendChild(expenseCell);

            row.appendChild(changeCell);

            row.appendChild(actionsCell);


            tableBody.appendChild(row);

        });

    }


    // ======================================
    // 16. RENDER MONTHLY COMPARISON
    // ======================================

    function renderComparison(records) {

        comparisonList.innerHTML = "";


        if (records.length < 2) {

            const message =
                createTextElement(

                    "p",

                    "analytics-no-comparison",

                    "Save at least two different monthly records to see a comparison."

                );

            comparisonList.appendChild(message);

            return;

        }


        // SHOW LATEST SIX RECORDS

        const latestRecords =
            records.slice(-6);


        latestRecords.forEach(function(record, index) {

            const originalIndex =
                records.findIndex(function(item) {

                    return item.month === record.month;

                });


            const previous =
                originalIndex > 0
                    ? records[originalIndex - 1]
                    : null;


            const comparison =
                getComparison(record, previous);


            // CARD

            const card =
                document.createElement("div");

            card.className =
                "analytics-comparison-item";


            const month =
                createTextElement(

                    "span",

                    "",

                    fullMonthName(record.month)

                );


            const units =
                createTextElement(

                    "h4",

                    "",

                    formatNumber(record.units) + " kWh"

                );


            const change =
                createTextElement(

                    "p",

                    comparison.className,

                    comparison.text

                );


            card.appendChild(month);

            card.appendChild(units);

            card.appendChild(change);


            comparisonList.appendChild(card);

        });

    }


    // ======================================
    // 17. RENDER FULL DASHBOARD
    // ======================================

    function renderDashboard() {

        const records = getSortedRecords();


        // STATISTICS

        updateStatistics(records);


        // CHART

        renderChart(records);


        // INSIGHTS

        updateInsights(records);


        // TABLE

        renderTable(records);


        // MONTHLY COMPARISON

        renderComparison(records);


        // BUTTON STATES

        exportButton.disabled =
            records.length === 0;


        clearButton.disabled =
            records.length === 0;

    }


    // ======================================
    // 18. RESET EDIT MODE
    // ======================================

    function resetEditMode() {

        editingMonth = null;

        analyticsForm.reset();


        formTitle.textContent =
            "Add Energy Record";


        saveButton.innerHTML =
            "Save Monthly Record <span>↗</span>";


        cancelEdit.hidden = true;


        formFeedback.textContent = "";

        formFeedback.className =
            "analytics-form-feedback";


        costPreview.textContent =
            "Rs 0.00";

    }


    // ======================================
    // 19. SAVE MONTHLY RECORD
    // ======================================

    analyticsForm.addEventListener("submit", function(event) {

        event.preventDefault();


        // CHECK REQUIRED FIELDS

        if (!analyticsForm.reportValidity()) {
            return;
        }


        // GET VALUES

        const month = recordMonth.value;

        const units = Number(recordUnits.value);

        const rate = Number(recordRate.value);


        // VALIDATE MONTH

        if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) {

            showFeedback(
                "Please select a valid month.",
                "error"
            );

            return;

        }


        // PREVENT FUTURE RECORDS

        const now = new Date();

        const currentMonth =
            now.getFullYear() +
            "-" +
            String(now.getMonth() + 1).padStart(2, "0");


        if (month > currentMonth) {

            showFeedback(
                "Future monthly records are not allowed. Please select the current or a previous month.",
                "error"
            );

            return;

        }


        // VALIDATE NUMBERS

        if (
            !Number.isFinite(units) ||
            units <= 0 ||
            units > 100000
        ) {

            showFeedback(
                "Units must be greater than zero and not exceed 100,000.",
                "error"
            );

            return;

        }


        if (
            !Number.isFinite(rate) ||
            rate <= 0 ||
            rate > 1000000
        ) {

            showFeedback(
                "Please enter a valid per-unit rate.",
                "error"
            );

            return;

        }


        const estimatedCost = units * rate;


        if (!Number.isFinite(estimatedCost)) {

            showFeedback(
                "The entered values are too large to calculate.",
                "error"
            );

            return;

        }


        // LOAD EXISTING RECORDS

        const records = getSortedRecords();


        // FIND EXISTING RECORD

        const existingRecord =
            records.find(function(record) {

                return record.month === month;

            });


        // ASK BEFORE REPLACING ANOTHER MONTH RECORD

        if (
            existingRecord &&
            month !== editingMonth
        ) {

            const confirmed = window.confirm(

                "A record for " +
                fullMonthName(month) +
                " already exists. Do you want to replace it?"

            );


            if (!confirmed) {
                return;
            }

        }


        // FIND ORIGINAL RECORD WHEN EDITING

        const originalRecord =
            editingMonth
                ? records.find(function(record) {

                    return record.month === editingMonth;

                })
                : null;


        const nowISO =
            new Date().toISOString();


        // CREATE UPDATED RECORD

        const newRecord = {

            month: month,

            units: units,

            rate: rate,

            estimatedCost: estimatedCost,

            createdAt: originalRecord
                ? originalRecord.createdAt
                : nowISO,

            updatedAt: nowISO

        };


        // REMOVE OLD AND REPLACED MONTH

        const updatedRecords =
            records.filter(function(record) {

                return (
                    record.month !== editingMonth &&
                    record.month !== month
                );

            });


        // ADD UPDATED RECORD

        updatedRecords.push(newRecord);


        // SORT AND SAVE

        updatedRecords.sort(function(a, b) {

            return a.month.localeCompare(b.month);

        });


        const saved =
            saveRecords(updatedRecords);


        if (!saved) {

            showFeedback(
                "Unable to save your record. Browser storage may be unavailable or full.",
                "error"
            );

            return;

        }


        // RESET FORM

        resetEditMode();


        // REFRESH DASHBOARD

        renderDashboard();


        // SUCCESS MESSAGE

        showFeedback(

            "Monthly record for " +
            fullMonthName(month) +
            " has been saved successfully.",

            "success"

        );

    });


    // ======================================
    // 20. EDIT MONTHLY RECORD
    // ======================================

    tableBody.addEventListener("click", function(event) {

        const editButton =
            event.target.closest(".analytics-edit-button");


        if (!editButton) {
            return;
        }


        const month =
            editButton.dataset.editMonth;


        const record =
            loadRecords().find(function(item) {

                return item.month === month;

            });


        if (!record) {
            return;
        }


        // ACTIVATE EDIT MODE

        editingMonth = record.month;


        // FILL FORM

        recordMonth.value = record.month;

        recordUnits.value = record.units;

        recordRate.value = record.rate;


        // UPDATE PREVIEW

        updateCostPreview();


        // CHANGE FORM TITLE

        formTitle.textContent =
            "Edit Energy Record";


        saveButton.innerHTML =
            "Update Monthly Record <span>↗</span>";


        cancelEdit.hidden = false;


        formFeedback.textContent =
            "You are editing " +
            fullMonthName(record.month) +
            ".";


        formFeedback.className =
            "analytics-form-feedback success";


        // SCROLL TO FORM

        document.getElementById("add-energy-record")
            .scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

    });


    // ======================================
    // 21. CANCEL EDIT MODE
    // ======================================

    cancelEdit.addEventListener("click", function() {

        resetEditMode();

    });


    // ======================================
    // 22. DELETE MONTHLY RECORD
    // ======================================

    tableBody.addEventListener("click", function(event) {

        const deleteButton =
            event.target.closest(".analytics-delete-button");


        if (!deleteButton) {
            return;
        }


        const month =
            deleteButton.dataset.deleteMonth;


        const confirmed = window.confirm(

            "Do you want to delete the record for " +
            fullMonthName(month) +
            "?"

        );


        if (!confirmed) {
            return;
        }


        const updatedRecords =
            loadRecords().filter(function(record) {

                return record.month !== month;

            });


        const saved =
            saveRecords(updatedRecords);


        if (!saved) {

            window.alert(
                "Unable to delete this energy record."
            );

            return;

        }


        if (editingMonth === month) {

            resetEditMode();

        }


        // REFRESH DASHBOARD

        renderDashboard();

    });


    // ======================================
    // 23. CLEAR ALL RECORDS
    // ======================================

    clearButton.addEventListener("click", function() {

        const records = loadRecords();

        if (records.length === 0) {
            return;
        }


        const confirmed = window.confirm(

            "Are you sure you want to delete all saved monthly energy records from this browser?"

        );


        if (!confirmed) {
            return;
        }


        const saved = saveRecords([]);


        if (!saved) {

            window.alert(
                "Unable to clear energy records."
            );

            return;

        }


        resetEditMode();

        renderDashboard();

    });


    // ======================================
    // 24. EXPORT CSV FILE
    // ======================================

    exportButton.addEventListener("click", function() {

        const records = getSortedRecords();

        if (records.length === 0) {
            return;
        }


        const rows = [

            [

                "Month",

                "Electricity Units (kWh)",

                "Rate Per Unit (Rs)",

                "Estimated Energy Cost (Rs)",

                "Last Updated"

            ]

        ];


        records.forEach(function(record) {

            rows.push([

                fullMonthName(record.month),

                record.units,

                record.rate,

                record.units * record.rate,

                record.updatedAt

            ]);

        });


        // BUILD CSV

        const csvContent = rows.map(function(row) {

            return row.map(function(value) {

                const safeValue =
                    String(value).replace(/"/g, '""');

                return '"' + safeValue + '"';

            }).join(",");

        }).join("\r\n");


        // DOWNLOAD FILE

        const blob = new Blob(

            ["\uFEFF" + csvContent],

            {
                type: "text/csv;charset=utf-8;"
            }

        );


        const url =
            URL.createObjectURL(blob);


        const link =
            document.createElement("a");


        link.href = url;

        link.download =
            "Bijli-Buddy-Energy-Records.csv";


        document.body.appendChild(link);

        link.click();

        link.remove();


        URL.revokeObjectURL(url);

    });


    // ======================================
    // 25. DYNAMIC FOOTER YEAR
    // ======================================

    if (footerYear) {

        footerYear.textContent =
            new Date().getFullYear();

    }


    // ======================================
    // 26. SET CURRENT MONTH AS DEFAULT
    // ======================================

    const today = new Date();

    const currentMonth =
        today.getFullYear() +
        "-" +
        String(today.getMonth() + 1).padStart(2, "0");


    recordMonth.max = currentMonth;

    recordMonth.value = currentMonth;


    // ======================================
    // 27. INITIAL DASHBOARD
    // ======================================

    renderDashboard();

})();
