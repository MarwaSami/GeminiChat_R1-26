
function addMessage(text, isUser) {
    const chatBody = document.getElementById("chatBody");
    const messageDiv = document.createElement("div");
    messageDiv.classList.add("message");
    if(isUser){
        messageDiv.classList.add("user-message");
    }
    messageDiv.textContent = text;
    chatBody.appendChild(messageDiv);
}

function send() {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent', true);
    xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.setRequestHeader('X-goog-api-key',localStorage.getItem("API"));
    let message = document.getElementById("userInput").value;
    addMessage(message, true);
    let conversationHistory = JSON.parse(localStorage.getItem('conversationHistory')) || [];
    conversationHistory.push({ role: 'user', parts: [{ text: message }] });

    const requestBody = {
        contents: conversationHistory,
        generationConfig: {
            temperature: 0.7
        }
    };

    xhr.send(JSON.stringify(requestBody));

    xhr.onreadystatechange = function() {
        if (xhr.readyState === 4) {
            if (xhr.status === 200) {
                const jsonData = JSON.parse(xhr.responseText);
                const content = jsonData.candidates[0].content.parts[0].text;
                addMessage(content, false);
                conversationHistory.push({ role: 'model', parts: [{ text: content }] });
                localStorage.setItem('conversationHistory', JSON.stringify(conversationHistory));
                //updateHistory();
                document.getElementById("userInput").value = "";
            } else {
                console.error("Error:", xhr.status, xhr.statusText);
                addMessage("Error: Unable to get response from AI.", false);
            }
        }
    };
}


// function updateHistory() {
//     const historyList = document.getElementById("historyList");
//     historyList.innerHTML = "";
//     const conversationHistory = JSON.parse(localStorage.getItem('conversationHistory')) || [];
//     conversationHistory.forEach((entry, index) => {
//         const historyItem = document.createElement("div");
//         historyItem.className = "history-item";
//         historyItem.textContent = entry.parts[0].text.substring(0, 50) + (entry.parts[0].text.length > 50 ? "..." : "");
//         historyItem.addEventListener("click", () => {
//             console.log("Clicked history item:", index);
//         });
//         historyList.appendChild(historyItem);
//     });
// }
