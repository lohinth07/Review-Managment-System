const STORAGE_KEY = "rms_reviews_v2";

let form = document.getElementById("reviewForm");
let nameInput = document.getElementById("userName");
let emailInput = document.getElementById("userEmail");
let reviewInput = document.getElementById("userReview");
let starInput = document.getElementById("starInput");
let starButtons = document.querySelectorAll(".star-btn");
let ratingHint = document.getElementById("ratingHint");
let ratingError = document.getElementById("ratingError");
let successMsg = document.getElementById("successMsg");
let reviewList = document.getElementById("reviewList");
let totalCount = document.getElementById("totalCount");
let avgRating = document.getElementById("avgRating");
let avgStars = document.getElementById("avgStars");
let reviewCountBadge = document.getElementById("reviewCountBadge");
let navLinks = document.querySelectorAll(".nav-link");

let selectedRating = 0;
let successTimer = null;

const ratingLabels = ["Poor", "Fair", "Good", "Very good", "Excellent"];
const avatarColors = ["#3b5bdb", "#0ca678", "#e8590c", "#ae3ec9", "#1098ad"];

function loadReviews() {
  let saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) {
    return [];
  }
  try {
    let data = JSON.parse(saved);
    if (Array.isArray(data)) {
      return data;
    }
    return [];
  } catch (error) {
    return [];
  }
}

function saveReviews() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
}

let reviews = loadReviews();

function escapeText(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function buildStars(rating) {
  let stars = "";
  for (let i = 1; i <= 5; i++) {
    if (i <= rating) {
      stars += '<span class="star filled">★</span>';
    } else {
      stars += '<span class="star">★</span>';
    }
  }
  return stars;
}

function showReviews() {
  if (reviews.length === 0) {
    reviewList.innerHTML = `
      <div class="empty-state">
        <span class="empty-star">★★★★★</span>
        <p class="empty-title">No reviews yet.</p>
        <p class="empty-text">Be the first to share your feedback!</p>
        <a class="btn btn-primary empty-btn" href="#write-review">Write a Review</a>
      </div>`;
    return;
  }

  let html = "";
  for (let i = 0; i < reviews.length; i++) {
    let r = reviews[i];
    let initial = escapeText(r.name.charAt(0).toUpperCase());
    let color = avatarColors[i % avatarColors.length];
    let delay = Math.min(i, 8) * 60;

    html += `
      <article class="review-card" style="animation-delay: ${delay}ms">
        <div class="review-top">
          <span class="avatar" style="background: ${color}">${initial}</span>
          <div class="review-person">
            <h3 class="review-name">${escapeText(r.name)}</h3>
            <p class="review-date">${escapeText(r.date)}</p>
          </div>
          <div class="review-stars" aria-label="${r.rating} out of 5 stars">${buildStars(r.rating)}</div>
        </div>
        <p class="review-text">${escapeText(r.comment)}</p>
      </article>`;
  }
  reviewList.innerHTML = html;
}

function updateStats() {
  totalCount.textContent = reviews.length;
  reviewCountBadge.textContent = reviews.length;

  if (reviews.length === 0) {
    avgRating.textContent = "0.0";
    avgStars.innerHTML = buildStars(0);
    return;
  }

  let sum = 0;
  for (let i = 0; i < reviews.length; i++) {
    sum = sum + reviews[i].rating;
  }
  let average = sum / reviews.length;
  avgRating.textContent = average.toFixed(1);
  avgStars.innerHTML = buildStars(Math.round(average));
}

function paintStars(value) {
  for (let i = 0; i < starButtons.length; i++) {
    if (i < value) {
      starButtons[i].classList.add("filled");
    } else {
      starButtons[i].classList.remove("filled");
    }
    starButtons[i].setAttribute("aria-pressed", i + 1 === selectedRating);
  }
}

for (let i = 0; i < starButtons.length; i++) {
  let button = starButtons[i];
  let value = Number(button.dataset.value);

  button.addEventListener("click", function () {
    selectedRating = value;
    paintStars(selectedRating);
    ratingHint.textContent = value + " / 5 — " + ratingLabels[value - 1];
    ratingError.hidden = true;
  });

  button.addEventListener("mouseenter", function () {
    paintStars(value);
  });
}

starInput.addEventListener("mouseleave", function () {
  paintStars(selectedRating);
});

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let comment = reviewInput.value.trim();

  if (name === "") {
    nameInput.focus();
    return;
  }
  if (email === "") {
    emailInput.focus();
    return;
  }
  if (selectedRating === 0) {
    ratingError.hidden = false;
    return;
  }
  if (comment === "") {
    reviewInput.focus();
    return;
  }

  let newReview = {
    name: name,
    email: email,
    rating: selectedRating,
    comment: comment,
    date: new Date().toLocaleDateString("en-GB", {
      day: "numeric", month: "short", year: "numeric"
    })
  };

  reviews.unshift(newReview);
  saveReviews();
  showReviews();
  updateStats();

  form.reset();
  selectedRating = 0;
  paintStars(0);
  ratingHint.textContent = "Tap a star to rate";

  showSuccess("Thank you, " + name + "! Your review was submitted successfully.");
});

function showSuccess(message) {
  successMsg.textContent = "✓ " + message;
  successMsg.hidden = false;
  clearTimeout(successTimer);
  successTimer = setTimeout(function () {
    successMsg.hidden = true;
  }, 5000);
}

let sectionIds = ["home", "write-review", "reviews"];

function updateActiveLink() {
  let current = "home";
  for (let i = 0; i < sectionIds.length; i++) {
    let section = document.getElementById(sectionIds[i]);
    let sectionTop = section.getBoundingClientRect().top + window.scrollY;
    if (window.scrollY >= sectionTop - 140) {
      current = sectionIds[i];
    }
  }
  for (let i = 0; i < navLinks.length; i++) {
    if (navLinks[i].getAttribute("href") === "#" + current) {
      navLinks[i].classList.add("active");
    } else {
      navLinks[i].classList.remove("active");
    }
  }
}

window.addEventListener("scroll", updateActiveLink);

paintStars(0);
showReviews();
updateStats();
updateActiveLink();
