(function() {
    // Create the main chat container
    var chatContainer = document.createElement('div');
    chatContainer.id = 'chat-container';
    chatContainer.style.position = 'fixed';
    chatContainer.style.bottom = '20px';
    chatContainer.style.right = '20px';
    chatContainer.style.width = '300px';
    chatContainer.style.border = '1px solid #ccc';
    chatContainer.style.borderRadius = '8px';
    chatContainer.style.backgroundColor = '#fff';
    chatContainer.style.boxShadow = '0 2px 10px rgba(0,0,0,0.2)';
    chatContainer.style.fontFamily = 'Arial, sans-serif';
    chatContainer.style.display = 'flex';
    chatContainer.style.flexDirection = 'column';
    chatContainer.style.overflow = 'hidden';
    chatContainer.style.zIndex = '1000';

    // Create the chat messages area
    var messagesArea = document.createElement('div');
    messagesArea.id = 'chat-messages';
    messagesArea.style.flex = '1';
    messagesArea.style.padding = '10px';
    messagesArea.style.overflowY = 'auto';
    messagesArea.style.maxHeight = '400px';

    // Create the input container
    var inputContainer = document.createElement('div');
    inputContainer.style.display = 'flex';
    inputContainer.style.borderTop = '1px solid #ccc';

    var inputField = document.createElement('input');
    inputField.type = 'text';
    inputField.placeholder = 'Type your message...';
    inputField.style.flex = '1';
    inputField.style.padding = '10px';
    inputField.style.border = 'none';
    inputField.style.outline = 'none';

    var sendButton = document.createElement('button');
    sendButton.textContent = 'Send';
    sendButton.style.padding = '10px';
    sendButton.style.border = 'none';
    sendButton.style.backgroundColor = '#007bff';
    sendButton.style.color = 'white';
    sendButton.style.cursor = 'pointer';

    inputContainer.appendChild(inputField);
    inputContainer.appendChild(sendButton);

    chatContainer.appendChild(messagesArea);
    chatContainer.appendChild(inputContainer);
    document.body.appendChild(chatContainer);

    // Function to add messages to the chat window
    function addMessage(text, sender) {
        var messageDiv = document.createElement('div');
        messageDiv.textContent = text;
        messageDiv.style.margin = '5px 0';
        messageDiv.style.padding = '8px';
        messageDiv.style.borderRadius = '10px';

        if (sender === 'user') {
            messageDiv.style.backgroundColor = '#DCF8C6';
            messageDiv.style.textAlign = 'right';
        } else {
            messageDiv.style.backgroundColor = '#F1F0F0';
            messageDiv.style.textAlign = 'left';
        }

        messagesArea.appendChild(messageDiv);
        messagesArea.scrollTop = messagesArea.scrollHeight;  // Auto-scroll to latest message
    }

    // Function to send a message to the backend
    function sendMessage() {
        var message = inputField.value.trim();
        if (!message) return;
        addMessage("You: " + message, 'user');
        inputField.value = '';

        fetch('http://127.0.0.1:5000/chat', { 
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: message })
        })
        
        .then(response => response.json())
        .then(data => {
            if (data.reply) {
                addMessage("Bot: " + data.reply, 'bot');
            } else {
                addMessage("Bot: No response received.", 'bot');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            addMessage("Bot: Error connecting to server.", 'bot');
        });
    }

    // Send message on button click or Enter key press
    sendButton.addEventListener('click', sendMessage);
    inputField.addEventListener('keypress', function (event) {
        if (event.key === 'Enter') {
            sendMessage();
        }
    });
})();
