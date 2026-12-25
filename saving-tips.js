
// =====================================
// BIJLI BUDDY - SAVING TIPS JAVASCRIPT
// =====================================

// Footer year
const savingFooterYear = document.getElementById("savingFooterYear");

if (savingFooterYear) {
    savingFooterYear.textContent = new Date().getFullYear();
}

// =====================================
// ELECTRICITY SAVING CALCULATOR
// =====================================

const savingCalculatorForm = document.getElementById("savingCalculatorForm");
const savingCalculatorResult = document.getElementById("savingCalculatorResult");

if (savingCalculatorForm && savingCalculatorResult) {

    savingCalculatorForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const watts = Number(document.getElementById("applianceWatts").value);
        const hours = Number(document.getElementById("hoursSaved").value);
        const rate = Number(document.getElementById("electricityRate").value);

        if (
            !Number.isFinite(watts) ||
            !Number.isFinite(hours) ||
            !Number.isFinite(rate) ||
            watts <= 0 ||
            hours <= 0 ||
            hours > 24 ||
            rate <= 0
        ) {
            savingCalculatorResult.textContent =
                "Please enter valid values. Hours must be between 1 and 24.";
            return;
        }

        // Estimated electricity saved
        const dailyUnits = (watts * hours) / 1000;
        const monthlyUnits = dailyUnits * 30;
        const monthlySavings = monthlyUnits * rate;

        savingCalculatorResult.innerHTML = `
            <strong>Your Estimated Monthly Savings</strong>
            <p>Daily Units Saved: ${dailyUnits.toFixed(2)} kWh</p>
            <p>Monthly Units Saved: ${monthlyUnits.toFixed(2)} kWh</p>
            <p>Estimated Monthly Amount: Rs. ${monthlySavings.toFixed(2)}</p>
            <small>This is an estimate based on 30 days and your entered rate.</small>
        `;
    });
}

// =====================================
// SAVING TIPS CHECKLIST
// =====================================

const savingChecks = document.querySelectorAll(".saving-check");
const savingProgressText = document.getElementById("savingProgressText");
const savingProgressBar = document.getElementById("savingProgressBar");

const checklistStorageKey = "bijliBuddySavingChecklist";

// Load saved checklist
try {
    const savedChecklist = JSON.parse(
        localStorage.getItem(checklistStorageKey)
    );

    if (Array.isArray(savedChecklist)) {
        savingChecks.forEach((checkbox, index) => {
            checkbox.checked = savedChecklist[index] === true;
        });
    }
} catch (error) {
    console.warn("Checklist could not be loaded.");
}

// Update checklist progress
function updateSavingProgress() {

    const total = savingChecks.length;

    const completed = Array.from(savingChecks).filter(
        checkbox => checkbox.checked
    ).length;

    const percentage = total > 0
        ? (completed / total) * 100
        : 0;

    if (savingProgressText) {
        savingProgressText.textContent =
            `${completed} / ${total} completed`;
    }

    if (savingProgressBar) {
        savingProgressBar.style.width = `${percentage}%`;
    }

    // Save checklist
    try {
        const checklistData = Array.from(savingChecks).map(
            checkbox => checkbox.checked
        );

        localStorage.setItem(
            checklistStorageKey,
            JSON.stringify(checklistData)
        );
    } catch (error) {
        console.warn("Checklist could not be saved.");
    }
}

// Listen for checkbox changes
savingChecks.forEach(checkbox => {
    checkbox.addEventListener("change", updateSavingProgress);
});

// Initial progress
updateSavingProgress();

console.log("Bijli Buddy Saving Tips loaded successfully!");
