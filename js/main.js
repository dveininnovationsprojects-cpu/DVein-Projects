
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initChatbot();
  initEnquiryForm();
  setYear();
});

function setYear() {
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();
}

function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const links = document.querySelector(".nav-links");
  if (toggle && links) {
    toggle.addEventListener("click", () => {
      links.classList.toggle("open");
    });
  }
}

function initChatbot() {
  const root = document.getElementById("chatbot-root");
  if (!root) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.className = "chatbot-toggle";
  toggleBtn.textContent = "💬";
  root.appendChild(toggleBtn);

  const win = document.createElement("div");
  win.className = "chatbot-window";
  win.style.display = "none";
  win.innerHTML = `
    <div class="chatbot-header">
      <span>YogaFlow Assistant</span>
      <small style="font-size:0.72rem;">Classes · Plans · Batches</small>
    </div>
    <div class="chatbot-body" id="chatBody"></div>
    <div class="chatbot-input">
      <input type="text" id="chatInput" placeholder="Ask about batches, levels, online classes..." />
      <button id="chatSend">Send</button>
    </div>
  `;
  root.appendChild(win);

  const body = win.querySelector("#chatBody");
  const input = win.querySelector("#chatInput");
  const send = win.querySelector("#chatSend");

  function addMessage(text, type) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${type}`;
    msg.textContent = text;
    body.appendChild(msg);
    body.scrollTop = body.scrollHeight;
  }

  addMessage(
    "Namaste! I’m the YogaFlow assistant. Ask me about timings, levels, trial classes or membership options. 🧘‍♀️",
    "bot"
  );

  toggleBtn.addEventListener("click", () => {
    win.style.display = win.style.display === "none" ? "flex" : "none";
  });

  function handleSend() {
    const text = input.value.trim();
    if (!text) return;
    addMessage(text, "user");
    input.value = "";
    respondToUser(text, addMessage);
  }

  send.addEventListener("click", handleSend);
  input.addEventListener("keyup", (e) => {
    if (e.key === "Enter") handleSend();
  });
}

function respondToUser(text, addMessage) {
  const t = text.toLowerCase();

  if (t.includes("timing") || t.includes("time") || t.includes("batch")) {
    addMessage(
      "We run early morning, evening and a few weekend batches. The Schedule page shows a sample grid, and we’ll confirm exact slots when you enquire.",
      "bot"
    );
  } else if (t.includes("beginner") || t.includes("new") || t.includes("start")) {
    addMessage(
      "If you’re a beginner, Foundations Flow and Slow Stretch & Restore are the safest starting points. You can book a 3-class trial to experience both.",
      "bot"
    );
  } else if (t.includes("online") || t.includes("zoom") || t.includes("from home")) {
    addMessage(
      "Yes, we offer live online classes plus hybrid plans where you mix studio and online sessions. Hybrid Quarterly is our most popular option.",
      "bot"
    );
  } else if (t.includes("price") || t.includes("fees") || t.includes("cost") || t.includes("membership")) {
    addMessage(
      "Trial packs start around ₹499, monthly studio memberships from about ₹3,200, and hybrid quarterly plans from about ₹8,500. Exact fees depend on offers and frequency.",
      "bot"
    );
  } else if (t.includes("injury") || t.includes("pain") || t.includes("back") || t.includes("knee")) {
    addMessage(
      "Many of our students come in with back, neck or knee issues. We recommend a Foundations or Restore class first, and please mention your condition in the contact form so the teacher can plan.",
      "bot"
    );
  } else if (t.includes("trial") || t.includes("first") || t.includes("demo")) {
    addMessage(
      "You can book a 3-class Starter Trial via the Contact page. Share your preferred timings and we’ll suggest batches that fit.",
      "bot"
    );
  } else if (t.includes("where") || t.includes("location") || t.includes("studio")) {
    addMessage(
      "Our studio is in Indiranagar, Bangalore – a short walk from the metro. Full address and map are on the Contact page.",
      "bot"
    );
  } else {
    addMessage(
      "Great question! For anything specific, fill the Contact form with your goals and timings. I can help with quick doubts about levels, timings and plan types.",
      "bot"
    );
  }
}

function initEnquiryForm() {
  if (document.body.getAttribute("data-page") !== "contact") return;
  const form = document.getElementById("enquiryForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you! Our team will review your details and contact you with suitable batches and plans.");
    form.reset();
  });
}
