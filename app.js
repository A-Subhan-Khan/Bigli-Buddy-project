
// ==============================
// MOBILE NAVIGATION MENU
// ==============================

const menuToggle = document.getElementById("menuToggle");

const navMenu = document.getElementById("navMenu");


// OPEN AND CLOSE MENU

menuToggle.addEventListener("click", function () {

    navMenu.classList.toggle("show");

    const isOpen = navMenu.classList.contains("show");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close menu" : "Open menu"
    );

});


// CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// CLOSE MENU USING ESCAPE KEY

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        navMenu.classList.remove("show");

        menuToggle.setAttribute("aria-expanded", "false");

    }

});


/* ==========================================
   STEP 3 - INTERACTIVE ENERGY DASHBOARD
========================================== */


// SAMPLE ENERGY DATA

const energyDashboardData = {

    week: {
        usage: "248 kWh",
        cost: "Rs 8,420",
        average: "35.4 kWh",

        period: "Your sample usage during the last 7 days",

        labels: [
            "Mon", "Tue", "Wed", "Thu",
            "Fri", "Sat", "Sun"
        ],

        values: [
            26, 34, 30, 45, 38, 52, 23
        ],

        insight:
            "Your sample data shows the highest electricity usage on Saturday. Reviewing appliance usage on high-consumption days may help you identify saving opportunities."
    },


    month: {
        usage: "800 kWh",
        cost: "Rs 27,600",
        average: "26.7 kWh",

        period: "Your sample usage during the last 30 days",

        labels: [
            "Week 1", "Week 2", "Week 3", "Week 4"
        ],

        values: [
            180, 205, 194, 221
        ],

        insight:
            "Your fourth sample week has the highest consumption. Compare your appliance usage across the weeks to understand where electricity is being used."
    },


    year: {
        usage: "10,050 kWh",
        cost: "Rs 345,000",
        average: "27.5 kWh",

        period: "Your sample usage during the last 12 months",

        labels: [
            "Jan", "Feb", "Mar", "Apr",
            "May", "Jun", "Jul", "Aug",
            "Sep", "Oct", "Nov", "Dec"
        ],

        values: [
            690, 720, 760, 810,
            850, 920, 980, 960,
            910, 870, 820, 760
        ],

        insight:
            "Your sample annual data shows July as the highest-consumption month. Comparing seasonal usage can help you plan electricity consumption more effectively."
    }

};


// GET DASHBOARD ELEMENTS

const energyPeriodButtons =
    document.querySelectorAll(".period-btn");

const energyChartBars =
    document.getElementById("energyChartBars");


// UPDATE DASHBOARD

function updateEnergyDashboard(period) {

    const data = energyDashboardData[period];

    if (!data || !energyChartBars) {
        return;
    }


    // UPDATE STATISTICS

    document.getElementById("usageValue").textContent =
        data.usage;

    document.getElementById("costValue").textContent =
        data.cost;

    document.getElementById("averageValue").textContent =
        data.average;


    // UPDATE CHART DESCRIPTION

    document.getElementById("chartPeriod").textContent =
        data.period;


    // UPDATE SMART INSIGHTS

    document.getElementById("insightText").textContent =
        data.insight;


    // CLEAR PREVIOUS CHART

    energyChartBars.innerHTML = "";


    // FIND MAXIMUM VALUE

    const maximumValue = Math.max(...data.values);


    // GENERATE CHART BARS

    data.values.forEach(function(value, index) {

        // CREATE COLUMN

        const column = document.createElement("div");

        column.classList.add("chart-column");


        // VALUE LABEL

        const valueLabel = document.createElement("span");

        valueLabel.classList.add("chart-bar-value");

        valueLabel.textContent = value;


        // BAR TRACK

        const barTrack = document.createElement("div");

        barTrack.classList.add("chart-bar-track");


        // BAR

        const bar = document.createElement("div");

        bar.classList.add("chart-bar");

        const barHeight =
            Math.max(8, (value / maximumValue) * 100);

        bar.style.height = barHeight + "%";


        // ACCESSIBILITY

        bar.setAttribute(
            "aria-label",
            data.labels[index] + ": " + value + " sample units"
        );


        // DAY / MONTH LABEL

        const label = document.createElement("span");

        label.classList.add("chart-column-label");

        label.textContent = data.labels[index];


        // ADD ELEMENTS

        barTrack.appendChild(bar);

        column.appendChild(valueLabel);

        column.appendChild(barTrack);

        column.appendChild(label);

        energyChartBars.appendChild(column);

    });

}


// PERIOD BUTTON CLICK EVENTS

energyPeriodButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const selectedPeriod = button.dataset.period;


        // REMOVE OLD ACTIVE CLASS

        energyPeriodButtons.forEach(function(item) {

            item.classList.remove("active");

            item.setAttribute("aria-pressed", "false");

        });


        // ACTIVATE SELECTED BUTTON

        button.classList.add("active");

        button.setAttribute("aria-pressed", "true");


        // UPDATE CHART AND STATISTICS

        updateEnergyDashboard(selectedPeriod);

    });

});


// INITIAL DASHBOARD

updateEnergyDashboard("week");


/* ==========================================
   STEP 6 - BIJLI BUDDY DEMO ASSISTANT
========================================== */

(function () {

    const chatForm = document.getElementById("aiChatForm");

    const userInput = document.getElementById("aiUserInput");

    const chatMessages = document.getElementById("aiChatMessages");

    const suggestionButtons =
        document.querySelectorAll(".suggestion-btn");


    // CHECK WHETHER AI SECTION EXISTS

    if (!chatForm || !userInput || !chatMessages) {
        return;
    }


    // ADD MESSAGE TO CHAT

    function addChatMessage(text, sender) {

        const message = document.createElement("div");

        message.classList.add("chat-message");

        if (sender === "user") {

            message.classList.add("user-message");

        } else {

            message.classList.add("assistant-message");

        }


        // AVATAR

        const avatar = document.createElement("div");

        avatar.classList.add("message-avatar");

        avatar.textContent =
            sender === "user" ? "●" : "✦";


        // MESSAGE BUBBLE

        const bubble = document.createElement("div");

        bubble.classList.add("message-bubble");


        // AUTHOR NAME

        const author = document.createElement("span");

        author.classList.add("message-author");

        author.textContent =
            sender === "user" ? "YOU" : "BIJLI BUDDY";


        // MESSAGE TEXT

        const paragraph = document.createElement("p");

        paragraph.textContent = text;


        // APPEND ELEMENTS

        bubble.appendChild(author);

        bubble.appendChild(paragraph);

        message.appendChild(avatar);

        message.appendChild(bubble);

        chatMessages.appendChild(message);


        // SCROLL TO LATEST MESSAGE

        chatMessages.scrollTop = chatMessages.scrollHeight;

    }


    // ELECTRICITY KNOWLEDGE RESPONSE SYSTEM

    function getAssistantResponse(question) {

        const text = question.toLowerCase();


        // GREETING

        if (
            /\b(hi|hello|hey|salam|assalam|aoa)\b/.test(text)
        ) {

            return "Wa-Alaikum-Assalam! Welcome to Bijli Buddy. You can ask me about electricity bills, units, load shedding, complaints or saving electricity. What would you like to know?";

        }


        // BILL QUESTIONS

        if (
            text.includes("bill") ||
            text.includes("tariff") ||
            text.includes("electricity cost") ||
            text.includes("payment")
        ) {

            return "Electricity bills generally depend on the units consumed, applicable tariff slabs, taxes and other charges. To estimate your bill, visit our Bill Calculator and enter your consumption and applicable rate. Please remember that this demo does not have access to your actual K-Electric bill or current tariff.";

        }


        // LOAD SHEDDING QUESTIONS

        if (
            text.includes("load shedding") ||
            text.includes("outage") ||
            text.includes("power cut") ||
            text.includes("light") ||
            text.includes("bijli band") ||
            text.includes("electricity supply")
        ) {

            return "To check electricity outage information, select your area on our Load Shedding page. Please note that this prototype is not connected to K-Electric's live outage system, so it cannot confirm current outage timings. For verified updates, use your electricity provider's official channels.";

        }


        // COMPLAINT QUESTIONS

        if (
            text.includes("complaint") ||
            text.includes("complain") ||
            text.includes("fault") ||
            text.includes("meter problem") ||
            text.includes("register")
        ) {

            return "You can use our Complaint Management page to prepare a complaint. Select the issue, enter the required details and submit the form. This prototype will demonstrate local complaint registration; it will not automatically send your complaint to K-Electric.";

        }


        // SAVING ELECTRICITY QUESTIONS

        if (
            text.includes("save") ||
            text.includes("saving") ||
            text.includes("bachao") ||
            text.includes("reduce electricity") ||
            text.includes("kam bijli") ||
            text.includes("electricity consumption")
        ) {

            return "Here are some practical electricity-saving tips:\n\n1. Switch off unnecessary lights and appliances.\n2. Use energy-efficient LED lighting.\n3. Keep air-conditioner filters clean.\n4. Avoid leaving appliances on standby unnecessarily.\n5. Use natural light whenever possible.\n\nVisit our Saving Tips page for more guidance.";

        }


        // UNIT QUESTIONS

        if (
            text.includes("unit") ||
            text.includes("kwh") ||
            text.includes("kilowatt")
        ) {

            return "One electricity unit means 1 kilowatt-hour (kWh). It represents the energy consumed by a 1,000-watt appliance running for one hour.\n\nFor example: a 100-watt bulb running for 10 hours consumes 1 unit (1 kWh).\n\nYou can use our Energy Analytics section to explore sample consumption data.";

        }


        // USAGE AND ANALYTICS

        if (
            text.includes("usage") ||
            text.includes("consumption") ||
            text.includes("analytics") ||
            text.includes("energy data")
        ) {

            return "Electricity consumption can be measured in kWh. Monitoring your daily and monthly readings can help you understand your usage patterns. Visit the Energy Dashboard to explore its sample charts and usage insights.";

        }


        // SOLAR QUESTIONS

        if (
            text.includes("solar") ||
            text.includes("solar panel")
        ) {

            return "Solar panels convert sunlight into electrical energy. A suitable solar system depends on your electricity requirements, available roof space and local installation conditions. You should consult a qualified solar professional for a system assessment.";

        }


        // DEFAULT RESPONSE

        return "Thank you for your question! I can currently help with these topics:\n\n• Electricity bills and tariffs\n• Electricity units (kWh)\n• Load shedding information\n• Complaint guidance\n• Electricity saving tips\n• Solar energy basics\n\nPlease try asking about one of these topics.";

    }


    // HANDLE USER MESSAGE

    function sendUserMessage(messageText) {

        const question = messageText.trim();

        if (!question) {
            return;
        }


        // SHOW USER MESSAGE

        addChatMessage(question, "user");


        // GET SAMPLE KNOWLEDGE RESPONSE

        const answer = getAssistantResponse(question);


        // SHOW ASSISTANT ANSWER

        addChatMessage(answer, "assistant");

    }


    // FORM SUBMISSION

    chatForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const question = userInput.value.trim();

        if (!question) {
            return;
        }


        sendUserMessage(question);


        // CLEAR INPUT

        userInput.value = "";

        userInput.focus();

    });


    // SUGGESTED QUESTION BUTTONS

    suggestionButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const question = button.dataset.prompt;

            if (!question) {
                return;
            }

            sendUserMessage(question);

        });

    });


})();


// ==========================================
// STEP 7 - INTERACTIVE SAVING TIPS
// ==========================================

(function () {

    const savingButtons = document.querySelectorAll(
        ".saving-tip-toggle"
    );

    savingButtons.forEach(function(button) {

        button.addEventListener("click", function() {

            const targetId = button.getAttribute("aria-controls");

            const details = document.getElementById(targetId);

            // CHECK TARGET ELEMENT

            if (!details) {
                return;
            }

            // CHECK CURRENT STATE

            const isExpanded =
                button.getAttribute("aria-expanded") === "true";

            // TOGGLE DETAILS

            details.hidden = isExpanded;

            // UPDATE ACCESSIBILITY STATE

            button.setAttribute(
                "aria-expanded",
                String(!isExpanded)
            );

            // UPDATE BUTTON TEXT

            const label = button.querySelector(
                ".saving-toggle-label"
            );

            if (label) {

                label.textContent = isExpanded
                    ? "View Practical Tips"
                    : "Hide Practical Tips";

            }

        });

    });

})();


/* ==========================================
   STEP 8 - DYNAMIC COPYRIGHT YEAR
========================================== */

const footerYear = document.getElementById("footerYear");

if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

}
