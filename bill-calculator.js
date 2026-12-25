
/* ==========================================
   STEP 9 - BILL CALCULATOR ENGINE
========================================== */

(function () {

    // GET FORM ELEMENTS

    const billForm = document.getElementById("billForm");

    const unitsInput = document.getElementById("units");

    const rateInput = document.getElementById("ratePerUnit");

    const fixedInput = document.getElementById("fixedCharges");

    const taxInput = document.getElementById("taxRate");

    const otherInput = document.getElementById("otherCharges");


    // RESULT ELEMENTS

    const totalAmount = document.getElementById("totalAmount");

    const resultUnits = document.getElementById("resultUnits");

    const resultRate = document.getElementById("resultRate");

    const energyCharges = document.getElementById("energyCharges");

    const resultFixedCharges =
        document.getElementById("resultFixedCharges");

    const taxableAmount = document.getElementById("taxableAmount");

    const taxAmount = document.getElementById("taxAmount");

    const resultOtherCharges =
        document.getElementById("resultOtherCharges");

    const breakdownTotal =
        document.getElementById("breakdownTotal");

    const dailyAverage = document.getElementById("dailyAverage");

    const resultDate = document.getElementById("resultDate");

    const resultMessage = document.getElementById("resultMessage");

    const formError = document.getElementById("billFormError");

    const clearButton = document.getElementById("clearBill");

    const printButton = document.getElementById("printBill");

    const footerYear = document.getElementById("billFooterYear");


    // CHECK PAGE ELEMENTS

    if (!billForm || !unitsInput || !rateInput) {
        return;
    }


    // RUPEE FORMATTER

    const numberFormatter = new Intl.NumberFormat("en-PK", {

        minimumFractionDigits: 2,

        maximumFractionDigits: 2

    });


    function formatRupees(amount) {

        return "Rs " + numberFormatter.format(amount);

    }


    // UPDATE RESULT TEXT

    function updateText(element, value) {

        if (element) {

            element.textContent = value;

        }

    }


    // SHOW FORM ERROR

    function showError(message) {

        formError.textContent = message;

    }


    // ======================================
    // CALCULATE ELECTRICITY BILL
    // ======================================

    billForm.addEventListener("submit", function(event) {

        event.preventDefault();

        showError("");


        // CHECK REQUIRED INPUTS

        if (!billForm.reportValidity()) {

            return;

        }


        // GET INPUT VALUES

        const units = Number(unitsInput.value);

        const rate = Number(rateInput.value);

        const fixed = Number(fixedInput.value || 0);

        const taxPercentage = Number(taxInput.value || 0);

        const other = Number(otherInput.value || 0);


        // VALIDATE NUMBERS

        const values = [
            units,
            rate,
            fixed,
            taxPercentage,
            other
        ];


        if (!values.every(Number.isFinite)) {

            showError("Please enter valid numerical values.");

            return;

        }


        // CHECK NEGATIVE VALUES

        if (values.some(value => value < 0)) {

            showError("Negative values are not allowed.");

            return;

        }


        // CHECK MAXIMUM UNITS

        if (units > 100000) {

            showError("Please enter units within the allowed limit.");

            return;

        }


        // CHECK TAX PERCENTAGE

        if (taxPercentage > 100) {

            showError("Tax percentage cannot be greater than 100%.");

            return;

        }


        // ==================================
        // BILL CALCULATION
        // ==================================


        // STEP 1: ENERGY CHARGES

        const energy = units * rate;


        // STEP 2: TAXABLE AMOUNT

        const taxable = energy + fixed;


        // STEP 3: ESTIMATED TAX

        const tax = taxable * (taxPercentage / 100);


        // STEP 4: FINAL BILL

        const total = taxable + tax + other;


        // STEP 5: DAILY AVERAGE

        const dailyUsage = units / 30;


        // CHECK CALCULATED VALUES

        const results = [
            energy,
            taxable,
            tax,
            total,
            dailyUsage
        ];


        if (!results.every(Number.isFinite)) {

            showError("The entered values are too large to calculate.");

            return;

        }


        // ==================================
        // DISPLAY CALCULATED RESULTS
        // ==================================


        updateText(
            totalAmount,
            formatRupees(total)
        );


        updateText(
            breakdownTotal,
            formatRupees(total)
        );


        updateText(
            resultUnits,
            numberFormatter.format(units) + " kWh"
        );


        updateText(
            resultRate,
            formatRupees(rate) + " / unit"
        );


        updateText(
            energyCharges,
            formatRupees(energy)
        );


        updateText(
            resultFixedCharges,
            formatRupees(fixed)
        );


        updateText(
            taxableAmount,
            formatRupees(taxable)
        );


        updateText(
            taxAmount,
            formatRupees(tax)
        );


        updateText(
            resultOtherCharges,
            formatRupees(other)
        );


        updateText(
            dailyAverage,
            numberFormatter.format(dailyUsage) + " kWh"
        );


        // CALCULATION DATE

        const currentDate = new Intl.DateTimeFormat("en-PK", {

            day: "2-digit",

            month: "short",

            year: "numeric"

        }).format(new Date());


        updateText(resultDate, currentDate);


        // SUCCESS MESSAGE

        updateText(
            resultMessage,
            "Your estimate has been calculated successfully."
        );


        // ENABLE PRINT BUTTON

        printButton.disabled = false;


        // SCROLL TO RESULT ON SMALL SCREENS

        if (window.innerWidth <= 750) {

            document.getElementById("billResult").scrollIntoView({

                behavior: "smooth",

                block: "start"

            });

        }

    });


    // ======================================
    // CLEAR FORM AND RESET RESULT
    // ======================================

    clearButton.addEventListener("click", function() {


        // RESET INPUTS

        billForm.reset();


        // CLEAR ERROR

        showError("");


        // RESET OUTPUTS

        updateText(totalAmount, "Rs 0.00");

        updateText(breakdownTotal, "Rs 0.00");

        updateText(resultUnits, "—");

        updateText(resultRate, "—");

        updateText(energyCharges, "Rs 0.00");

        updateText(resultFixedCharges, "Rs 0.00");

        updateText(taxableAmount, "Rs 0.00");

        updateText(taxAmount, "Rs 0.00");

        updateText(resultOtherCharges, "Rs 0.00");

        updateText(dailyAverage, "—");

        updateText(resultDate, "Not calculated");

        updateText(
            resultMessage,
            "Enter your details to calculate your bill."
        );


        // DISABLE PRINT BUTTON

        printButton.disabled = true;

    });


    // ======================================
    // PRINT BILL ESTIMATE
    // ======================================

    printButton.addEventListener("click", function() {

        if (!printButton.disabled) {

            window.print();

        }

    });


    // ======================================
    // DYNAMIC FOOTER YEAR
    // ======================================

    if (footerYear) {

        footerYear.textContent = new Date().getFullYear();

    }


})();
