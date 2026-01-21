/****************************
 * AUTHENTICATION
 ****************************/

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if (email && password) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    alert("Please enter email and password");
  }
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

/****************************
 * PROTECT DASHBOARD
 ****************************/

if (window.location.pathname.includes("dashboard.html")) {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "index.html";
  }
}

/****************************
 * CHATBOT
 ****************************/

function sendMessage() {
  let input = document.getElementById("userInput");
  let chatBox = document.getElementById("chatBox");

  let userMsg = input.value.trim();
  if (!userMsg) return;

  // User message
  chatBox.innerHTML += `<p><b>You:</b> ${userMsg}</p>`;
  input.value = "";

  // Bot response
  let botReply = getBotResponse(userMsg);
  chatBox.innerHTML += `<p><b>Bot:</b> ${botReply}</p>`;

  // Auto scroll
  chatBox.scrollTop = chatBox.scrollHeight;
}

function getBotResponse(msg) {
  msg = msg.toLowerCase();

  if (msg.includes("intern")) {
    return "I recommend Web Development and AI internships based on current trends.";
  }

  if (msg.includes("course")) {
    return "Start with DSA, then move to Web Development or AI/ML based on your interest.";
  }

  if (msg.includes("skill")) {
    return "Focus on problem-solving, building projects, and being consistent.";
  }

  if (msg.includes("hello") || msg.includes("hi")) {
    return "Hello! 👋 How can I help you today?";
  }

  return "I can help with courses, internships, and skill guidance!";
}
