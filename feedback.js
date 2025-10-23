const FEEDBACK_API_URL = "https://script.google.com/macros/s/AKfycby4kPc_USrcn3IS035SW3HihmO7Q1Nv6Si3MO70upvC0oJjfKBE5gq-j_PpD3tBH5cYAw/exec";

let feedbackData = [];
let currentIndex = 0;

// Load feedback dynamically
function loadFeedback() {
  fetch(FEEDBACK_API_URL)
    .then(res => res.json())
    .then(data => {
      feedbackData = data;
      if (feedbackData.length > 0) {
        showFeedback(currentIndex);
      } else {
        document.getElementById("feedbackContent").innerHTML = "<p>No feedback yet.</p>";
      }
    })
    .catch(err => {
      console.error("Error loading feedback:", err);
      document.getElementById("feedbackContent").innerHTML = "<p>Failed to load feedback.</p>";
    });
}

// Show one feedback card
function showFeedback(index) {
  const fb = feedbackData[index];
  const name = fb.name || "Anonymous";
  const city = fb.city || "Coimbatore"; // ✅ use fb.city
  const rating = fb.rating ? parseInt(fb.rating) : 5;
  const comment = fb.comment || "No comment provided.";
  const date = fb.date || ""; // ✅ use fb.date

  const stars = "⭐".repeat(rating) + "☆".repeat(5 - rating);

document.getElementById("feedbackContent").innerHTML = `
  <div class="profile">
    <div class="profile-left">
      <img src="https://cdn-icons-png.flaticon.com/512/149/149071.png" alt="User">
      <div>
        <h3 class="name">${name}</h3>
        <p class="location">${city}</p>
      </div>
    </div>
    <div class="date">${date}</div>
  </div>
  <div class="stars">${stars}</div>
  <p class="comment">"${comment}"</p>
`;}


// Handle navigation
document.addEventListener("DOMContentLoaded", () => {
  loadFeedback();

  document.getElementById("prevBtn").addEventListener("click", () => {
    if (feedbackData.length === 0) return;
    currentIndex = (currentIndex - 1 + feedbackData.length) % feedbackData.length;
    showFeedback(currentIndex);
  });

  document.getElementById("nextBtn").addEventListener("click", () => {
    if (feedbackData.length === 0) return;
    currentIndex = (currentIndex + 1) % feedbackData.length;
    showFeedback(currentIndex);
  });
});
