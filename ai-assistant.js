
/* ==========================================
   BIJLI BUDDY - BROWSER BASED AI ASSISTANT
   No Node.js | No Terminal | No Backend
========================================== */

(function () {
    "use strict";

    // ======================================
    // 1. GET HTML ELEMENTS
    // ======================================

    const chatForm = document.getElementById("realAiChatForm");
    const userInput = document.getElementById("realAiInput");
    const messagesContainer = document.getElementById("realAiMessages");
    const sendButton = document.getElementById("realAiSendButton");
    const clearButton = document.getElementById("realAiClearChat");
    const suggestionButtons = document.querySelectorAll(".real-ai-suggestion");
    const connectionStatus = document.getElementById("aiConnectionStatus");
    const footerYear = document.getElementById("realAiFooterYear");

    if (!chatForm || !userInput || !messagesContainer || !sendButton) {
        console.error("AI Assistant HTML elements are missing.");
        return;
    }

    // ======================================
    // 2. SETTINGS
    // ======================================

    let conversation = [];
    let isSending = false;

    // ======================================
    // 3. CONNECTION STATUS
    // ======================================

    function setConnectionMode() {
        if (connectionStatus) {
            connectionStatus.textContent = "Local Demo Mode";

            if (connectionStatus.parentElement) {
                connectionStatus.parentElement.classList.remove("connected");
            }
        }
    }

    // ======================================
    // 4. SCROLL
    // ======================================

    function scrollToLatest() {
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // ======================================
    // 5. ADD MESSAGE
    // ======================================

    function addMessage(role, text) {
        const welcome = messagesContainer.querySelector(".real-ai-welcome");

        if (welcome) welcome.remove();

        const message = document.createElement("div");
        message.className = role === "user"
            ? "real-ai-message user"
            : "real-ai-message assistant";

        const avatar = document.createElement("div");
        avatar.className = "real-ai-message-avatar";
        avatar.textContent = role === "user" ? "●" : "✦";

        const bubble = document.createElement("div");
        bubble.className = "real-ai-bubble";

        const author = document.createElement("span");
        author.className = "real-ai-bubble-author";
        author.textContent = role === "user" ? "YOU" : "BIJLI BUDDY AI";

        const paragraph = document.createElement("p");
        paragraph.textContent = text;

        bubble.append(author, paragraph);
        message.append(avatar, bubble);
        messagesContainer.appendChild(message);

        scrollToLatest();
    }

    // ======================================
    // 6. TYPING ANIMATION
    // ======================================

    function showTypingIndicator() {
        const typing = document.createElement("div");
        typing.id = "realAiTyping";
        typing.className = "real-ai-message assistant";

        const avatar = document.createElement("div");
        avatar.className = "real-ai-message-avatar";
        avatar.textContent = "✦";

        const bubble = document.createElement("div");
        bubble.className = "real-ai-bubble";

        const author = document.createElement("span");
        author.className = "real-ai-bubble-author";
        author.textContent = "BIJLI BUDDY AI";

        const animation = document.createElement("div");
        animation.className = "real-ai-typing";

        for (let i = 0; i < 3; i++) {
            animation.appendChild(document.createElement("span"));
        }

        bubble.append(author, animation);
        typing.append(avatar, bubble);
        messagesContainer.appendChild(typing);

        scrollToLatest();
    }

    function removeTypingIndicator() {
        const typing = document.getElementById("realAiTyping");
        if (typing) typing.remove();
    }

    // ======================================
    // 7. DEMO KNOWLEDGE
    // ======================================

    function getDemoResponse(question) {
        const text = question.toLowerCase().trim();

        // GREETINGS
        if (/\b(hi|hello|hey|salam|assalam|aoa)\b/.test(text)) {
            return "Assalam-o-Alaikum! ⚡ Welcome to Bijli Buddy.\n\nMain aapko electricity bills, units, load shedding, solar energy aur electricity saving ke bare mein maloomat de sakta hoon.\n\nApna sawal poochiye!";
        }

        // ELECTRICITY UNITS
        if (/unit|kwh|kilowatt/.test(text)) {
            return "Electricity ka 1 unit = 1 kilowatt-hour (kWh) hota hai.\n\nExample:\n100 watt ka bulb 10 hours chale:\n\n100 × 10 ÷ 1000 = 1 unit.\n\nYani 1 unit = 1 kWh.";
        }

        // BILL
        if (/bill|billing|tariff|payment|invoice|bijli ka bill/.test(text)) {
            return "Electricity bill mein aam tor par energy charges, taxes, fixed charges aur doosri adjustments shamil ho sakti hain.\n\nBasic formula:\n\nUnits × Rate per Unit = Energy Charges\n\nActual bill mein tariff slabs aur taxes bhi ho sakte hain. Bijli Buddy calculator sirf estimated bill deta hai.";
        }

        // LOAD SHEDDING
        if (/load shedding|outage|power cut|bijli band|light nahi/.test(text)) {
            return "Aap Bijli Buddy ke Load Shedding Tracker mein apna Karachi area select karke community reports dekh sakte hain.\n\nNote: Ye reports users ki taraf se submit hoti hain. Ye live K-Electric data ya official outage schedule nahi hain.";
        }

        // VOLTAGE
        if (/voltage|low voltage|high voltage/.test(text)) {
            return "Voltage electrical supply ka potential difference hota hai.\n\nAgar voltage unusual ho to appliances ko nuqsan pahunch sakta hai. Wiring ya meter khud repair na karein. Electricity provider ya qualified electrician se rabta karein.";
        }

        // COMPLAINT
        if (/complaint|complain|register issue|problem report/.test(text)) {
            return "Bijli Buddy Complaint Management page par aap apni electricity problem ka record bana sakte hain.\n\nAapko unique Complaint ID milegi jisse apna record track kar sakte hain.\n\nNote: Filhal complaint browser mein save hoti hai. K-Electric ko officially submit nahi hoti.";
        }

        // SAVING
        if (/save|saving|bachao|reduce electricity|kam bijli|electricity tips/.test(text)) {
            return "Electricity bachane ke kuch asaan tareeqe:\n\n1. Unused lights band rakhein.\n2. LED bulbs use karein.\n3. AC filters ki safai manufacturer guidance ke mutabiq karein.\n4. Refrigerator ka door baar baar na kholein.\n5. Unused appliances switch off karein.\n6. Monthly units monitor karein.\n\nChoti choti aadatein electricity consumption kam karne mein madad kar sakti hain.";
        }

        // ANALYTICS
        if (/analytics|consumption|usage|monthly units|electricity data/.test(text)) {
            return "Bijli Buddy Energy Analytics mein aap monthly electricity records save kar sakte hain.\n\nIs mein aap dekh sakte hain:\n\n• Total units\n• Average consumption\n• Highest consumption month\n• Estimated expenses\n• Monthly comparison\n\nResults aapke enter kiye hue data par depend karte hain.";
        }

        // SOLAR
        if (/solar|panel|sunlight/.test(text)) {
            return "Solar panels sunlight ko electrical energy mein convert karte hain.\n\nSolar system ka size aapki electricity requirements, installation space aur budget par depend karta hai.\n\nInstallation se pehle qualified solar professional se assessment karwayein.";
        }

        // AC
        if (/ac|air conditioner|cooling/.test(text)) {
            return "AC ki electricity consumption kam karne ke liye:\n\n1. Temperature ko comfortable level par rakhein.\n2. Doors aur windows band rakhein.\n3. Filters regularly clean karein.\n4. Room ke mutabiq suitable AC use karein.\n5. Unnecessary cooling se bachein.";
        }

        // DEFAULT
        return "Shukriya! Main Bijli Buddy ka local demo assistant hoon.\n\nAap mujhse in topics par sawal pooch sakte hain:\n\n⚡ Electricity Units\n\n🧾 Electricity Bills\n\n🔌 Load Shedding\n\n📝 Complaints\n\n💡 Saving Tips\n\n☀ Solar Energy\n\n📊 Energy Analytics\n\nNote: Main predefined electricity knowledge use karta hoon, live AI model nahi.";
    }

    // ======================================
    // 8. SEND MESSAGE
    // ======================================

    async function sendMessage(message) {
        const question = message.trim();

        if (!question || isSending || question.length > 1200) {
            return;
        }

        isSending = true;
        sendButton.disabled = true;
        userInput.disabled = true;

        addMessage("user", question);

        conversation.push({
            role: "user",
            content: question
        });

        showTypingIndicator();

        try {
            // Local demo response: no server request.
            await new Promise(resolve => setTimeout(resolve, 700));

            const reply = getDemoResponse(question);

            removeTypingIndicator();
            addMessage("assistant", reply);

            conversation.push({
                role: "assistant",
                content: reply
            });

            conversation = conversation.slice(-12);

            setConnectionMode();

        } catch (error) {
            removeTypingIndicator();
            addMessage("assistant", "Sorry! Jawab dene mein masla aa gaya.");
            console.error(error);

        } finally {
            isSending = false;
            sendButton.disabled = false;
            userInput.disabled = false;
            userInput.focus();
        }
    }

    // ======================================
    // 9. CHAT FORM
    // ======================================

    chatForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const question = userInput.value.trim();

        if (!question) return;

        userInput.value = "";
        userInput.style.height = "auto";

        sendMessage(question);
    });

    // ======================================
    // 10. ENTER TO SEND
    // ======================================

    userInput.addEventListener("keydown", function(event) {
        if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
            event.preventDefault();
            chatForm.requestSubmit();
        }
    });

    // ======================================
    // 11. AUTO RESIZE
    // ======================================

    userInput.addEventListener("input", function() {
        userInput.style.height = "auto";
        userInput.style.height =
            Math.min(userInput.scrollHeight, 110) + "px";
    });

    // ======================================
    // 12. SUGGESTED QUESTIONS
    // ======================================

    suggestionButtons.forEach(function(button) {
        button.addEventListener("click", function() {
            const prompt = button.dataset.prompt;

            if (prompt && !isSending) {
                sendMessage(prompt);
            }
        });
    });

    // ======================================
    // 13. CLEAR CHAT
    // ======================================

    if (clearButton) {
        clearButton.addEventListener("click", function() {
            if (isSending) return;

            if (!window.confirm("Do you want to clear this conversation?")) {
                return;
            }

            conversation = [];

            messagesContainer.innerHTML = `
                <div class="real-ai-welcome">
                    <div class="welcome-ai-icon">✦</div>
                    <span>WELCOME TO BIJLI BUDDY</span>
                    <h2>
                        How Can I
                        <span>Help You Today?</span>
                    </h2>
                    <p>
                        Type your electricity question below
                        or choose one of the suggested topics.
                    </p>
                </div>
            `;

            userInput.value = "";
            userInput.style.height = "auto";

            setConnectionMode();
            userInput.focus();
        });
    }

    // ======================================
    // 14. FOOTER YEAR
    // ======================================

    if (footerYear) {
        footerYear.textContent = new Date().getFullYear();
    }

    // ======================================
    // 15. INITIAL MODE
    // ======================================

    setConnectionMode();

})();
