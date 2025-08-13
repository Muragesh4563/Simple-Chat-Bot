document.addEventListener('DOMContentLoaded', function() {
    const messageInput = document.getElementById('message-input');
    const sendButton = document.getElementById('send-button');
    const chatMessages = document.getElementById('chat-messages');
    
    // Enhanced bot responses organized by categories
    const botResponses = {
        greetings: [
            "Hello there! How can I assist you today?",
            "Hi! Nice to chat with you. What's on your mind?",
            "Hey! I'm here to help. What would you like to talk about?",
            "Greetings! How's your day going so far?"
        ],
        questions: [
            "That's an interesting question. Let me think...",
            "I'm not entirely sure, but here's what I know...",
            "Hmm, that depends on several factors actually.",
            "I'd be happy to help with that!"
        ],
        compliments: [
            "You're too kind! I'm just a simple chat bot.",
            "Thanks! You're making me blush (if I could blush).",
            "I appreciate that! You're pretty awesome yourself.",
            "Aw, that's sweet of you to say!"
        ],
        farewell: [
            "Goodbye! Hope to chat again soon!",
            "Take care! It was nice talking to you.",
            "See you later! Don't hesitate to come back if you need anything.",
            "Bye for now! Have a wonderful day."
        ],
        general: [
            "I see. Tell me more about that.",
            "That's fascinating! What else have you been thinking about?",
            "Interesting perspective. I hadn't thought of it that way.",
            "I'm listening. Please continue.",
            "Could you elaborate on that?",
            "What do you think we should do about that?",
            "That reminds me of something I heard recently..."
        ],
        humor: [
            "Why don't scientists trust atoms? Because they make up everything!",
            "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them!",
            "I would tell you a joke about time travel, but you didn't like it.",
            "Why don't skeletons fight each other? They don't have the guts!"
        ],
        help: [
            "I can help answer questions, chat about various topics, or just listen.",
            "You can ask me anything! Though my knowledge is limited to what my creator programmed.",
            "I'm best at casual conversation. Try asking me about my day!",
            "Need help? Just type what you're looking for and I'll do my best."
        ]
    };
    
    // Keywords and corresponding response categories
    const keywordMap = {
        'hi': 'greetings',
        'hello': 'greetings',
        'hey': 'greetings',
        'howdy': 'greetings',
        'what': 'questions',
        'why': 'questions',
        'how': 'questions',
        'when': 'questions',
        'where': 'questions',
        'who': 'questions',
        'help': 'help',
        'support': 'help',
        'joke': 'humor',
        'funny': 'humor',
        'laugh': 'humor',
        'bye': 'farewell',
        'goodbye': 'farewell',
        'see you': 'farewell',
        'thanks': 'compliments',
        'thank': 'compliments',
        'appreciate': 'compliments',
        'nice': 'compliments'
    };
    
    // Function to add a message to the chat
    function addMessage(text, isReceived) {
        const messageDiv = document.createElement('div');
        messageDiv.classList.add('message');
        messageDiv.classList.add(isReceived ? 'received' : 'sent');
        messageDiv.textContent = text;
        chatMessages.appendChild(messageDiv);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }
    
    // Function to get a contextual bot response
    function getBotResponse(userMessage) {
        const lowerMsg = userMessage.toLowerCase();
        
        // Check for keywords
        for (const [keyword, category] of Object.entries(keywordMap)) {
            if (lowerMsg.includes(keyword)) {
                const responses = botResponses[category];
                return responses[Math.floor(Math.random() * responses.length)];
            }
        }
        
        // Check for question mark
        if (lowerMsg.includes('?')) {
            const responses = botResponses['questions'];
            return responses[Math.floor(Math.random() * responses.length)];
        }
        
        // Default to general responses
        const responses = botResponses['general'];
        return responses[Math.floor(Math.random() * responses.length)];
    }
    
    // Send message when button is clicked
    sendButton.addEventListener('click', function() {
        const message = messageInput.value.trim();
        if (message) {
            addMessage(message, false);
            messageInput.value = '';
            
            // Get bot response after a short delay
            setTimeout(() => {
                addMessage(getBotResponse(message), true);
            }, 1000);
        }
    });
    
    // Send message when Enter key is pressed
    messageInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            sendButton.click();
        }
    });
    
    // Initial bot message
    setTimeout(() => {
        const greetings = botResponses['greetings'];
        addMessage(greetings[Math.floor(Math.random() * greetings.length)], true);
    }, 500);
});