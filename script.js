var reviews = [];
var STORAGE_KEY = "rms_reviews";
var selectedRating = 0;
function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
}
function loadData() {
  var saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    reviews = JSON.parse(saved);
  } else {
    reviews = [
      { id: 1, customerName: "Aarav Patel", email: "aarav@gmail.com", productName: "Wireless Headphones", rating: 5, comment: "Great sound quality and long battery life.", date: "2026-01-10" },
      { id: 2, customerName: "Priya Nair", email: "priya@gmail.com", productName: "Online Python Course", rating: 4, comment: "Concepts are explained clearly. Very helpful.", date: "2026-01-18" },
      { id: 3, customerName: "Rohan Mehta", email: "rohan@gmail.com", productName: "Coffee Maker", rating: 3, comment: "Coffee is good but the machine is noisy.", date: "2026-02-02" },
      { id: 4, customerName: "Sneha Kulkarni", email: "sneha@gmail.com", productName: "Yoga Classes", rating: 5, comment: "Best classes in the city. Very flexible timings.", date: "2026-02-14" }
    ];
    saveData();
  }
}
function getTotalReviews() {
  return reviews.length;
}
function getAverageRating() {
  if (reviews.length === 0) return 0;
  var sum = 0;
  for (var i = 0; i < reviews.length; i++) {
    sum = sum + reviews[i].rating;
  }
  return sum / reviews.length;
}
function addReview(name, email, product, rating, comment) {
  var id = reviews.length + 1;
  var today = new Date().toISOString().slice(0, 10);
  reviews.push({ id: id, customerName: name, email: email, productName: product, rating: rating, comment: comment, date: today });
  saveData();
}

function deleteReview(id) {
  var r = null;
  for (var i = 0; i < reviews.length; i++) {
    if (reviews[i].id === id) r = reviews[i];
  }
  if (r && confirm('Delete review by "' + r.customerName + '"?')) {
    var newList = [];
    for (var j = 0; j < reviews.length; j++) {
      if (reviews[j].id !== id) newList.push(reviews[j]);
    }
    reviews = newList;
    saveData();
    showToast("Review deleted.");
    showPage(currentPage);
  }
}
function starsHTML(rating) {
  var html = "";
  for (var i = 1; i <= 5; i++) {
    if (i <= rating) html = html + "&#9733;";
    else html = html + '<span class="empty">&#9733;</span>';
  }
  return html;
}

function esc(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showToast(message) {
  var t = document.getElementById("toast");
  t.textContent = message;
  t.classList.add("show");
  setTimeout(function () { t.classList.remove("show"); }, 3000);
}

var currentPage = "home";

function showPage(page) {
  currentPage = page;
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) pages[i].classList.remove("active");
  document.getElementById("page-" + page).classList.add("active");
  var btns = document.querySelectorAll(".nav-btn");
  for (var j = 0; j < btns.length; j++) {
    if (btns[j].getAttribute("data-page") === page) btns[j].classList.add("active");
    else btns[j].classList.remove("active");
  }
  if (page === "home") renderHome();
  if (page === "view") renderView();
  if (page === "admin") renderAdmin();
  window.scrollTo(0, 0);
}

function reviewCardHTML(r) {
  return '' +
    '<div class="review-card">' +
      '<div class="review-head">' +
        '<div>' +
          '<div class="reviewer-name">' + esc(r.customerName) + '</div>' +
          '<div class="reviewer-email">' + esc(r.email) + '</div>' +
        '</div>' +
        '<span class="product-tag">' + esc(r.productName) + '</span>' +
      '</div>' +
      '<div class="stars">' + starsHTML(r.rating) + ' ' + r.rating + '/5</div>' +
      '<p class="review-desc">' + esc(r.comment) + '</p>' +
      '<div class="review-foot">' +
        '<span class="review-date">' + r.date + '</span>' +
        '<button class="btn btn-danger" onclick="deleteReview(' + r.id + ')">Delete</button>' +
      '</div>' +
    '</div>';
}

function renderHome() {
  document.getElementById("homeTotal").textContent = getTotalReviews();
  document.getElementById("homeAvg").textContent = getAverageRating().toFixed(1);

  var box = document.getElementById("homeReviews");
  if (reviews.length === 0) {
    box.innerHTML = '<div class="empty-state">No reviews yet. Add the first review.</div>';
    return;
  }
  var html = "";
  var start = reviews.length - 3;
  if (start < 0) start = 0;
  for (var i = reviews.length - 1; i >= start; i--) {
    html = html + reviewCardHTML(reviews[i]);
  }
  box.innerHTML = html;
}

function renderView() {
  var box = document.getElementById("allReviews");
  if (reviews.length === 0) {
    box.innerHTML = '<div class="empty-state">No reviews available.</div>';
    return;
  }
  var html = "";
  for (var i = reviews.length - 1; i >= 0; i--) {
    html = html + reviewCardHTML(reviews[i]);
  }
  box.innerHTML = html;
}

function renderAdmin() {
  document.getElementById("adminTotal").textContent = getTotalReviews();
  document.getElementById("adminAvg").textContent = getAverageRating().toFixed(1);

  var body = document.getElementById("adminTableBody");
  if (reviews.length === 0) {
    body.innerHTML = '<tr><td colspan="6" style="text-align:center;color:#777;">No reviews available.</td></tr>';
    return;
  }
  var html = "";
  for (var i = 0; i < reviews.length; i++) {
    var r = reviews[i];
    html = html + '<tr>' +
      '<td><b>' + esc(r.customerName) + '</b><br><small style="color:#999;">' + esc(r.email) + '</small></td>' +
      '<td>' + esc(r.productName) + '</td>' +
      '<td><span class="stars">' + starsHTML(r.rating) + '</span></td>' +
      '<td>' + esc(r.comment) + '</td>' +
      '<td>' + r.date + '</td>' +
      '<td><button class="btn btn-danger" onclick="deleteReview(' + r.id + ')">Delete</button></td>' +
    '</tr>';
  }
  body.innerHTML = html;
}

var ratingWords = ["", "Poor", "Fair", "Good", "Very Good", "Excellent"];

function updateStars() {
  var btns = document.querySelectorAll(".star-btn");
  for (var i = 0; i < btns.length; i++) {
    var val = Number(btns[i].getAttribute("data-val"));
    if (val <= selectedRating) btns[i].classList.add("filled");
    else btns[i].classList.remove("filled");
  }
  if (selectedRating > 0) {
    document.getElementById("ratingLabel").textContent = selectedRating + "/5 - " + ratingWords[selectedRating];
  } else {
    document.getElementById("ratingLabel").textContent = "Select a rating";
  }
}

var starButtons = document.querySelectorAll(".star-btn");
for (var s = 0; s < starButtons.length; s++) {
  starButtons[s].addEventListener("click", function () {
    selectedRating = Number(this.getAttribute("data-val"));
    updateStars();
    document.getElementById("errRating").classList.remove("show");
  });
}

function setError(inputId, msgId, hasError) {
  document.getElementById(inputId).classList.toggle("error", hasError);
  document.getElementById(msgId).classList.toggle("show", hasError);
}

document.getElementById("reviewForm").addEventListener("submit", function (event) {
  event.preventDefault();

  var name = document.getElementById("custName").value.trim();
  var email = document.getElementById("custEmail").value.trim();
  var product = document.getElementById("productName").value.trim();
  var comment = document.getElementById("reviewDesc").value.trim();

  var valid = true;

  if (name.length < 2) { setError("custName", "errName", true); valid = false; }
  else { setError("custName", "errName", false); }

  var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) { setError("custEmail", "errEmail", true); valid = false; }
  else { setError("custEmail", "errEmail", false); }

  if (product.length < 2) { setError("productName", "errProduct", true); valid = false; }
  else { setError("productName", "errProduct", false); }

  if (selectedRating < 1 || selectedRating > 5) { setError(null, "errRating", true); valid = false; }
  else { setError(null, "errRating", false); }

  if (comment.length < 10) { setError("reviewDesc", "errDesc", true); valid = false; }
  else { setError("reviewDesc", "errDesc", false); }

  if (!valid) {
    showToast("Please fix the errors in the form.");
    return;
  }

  addReview(name, email, product, selectedRating, comment);

  document.getElementById("successBox").classList.add("show");
  showToast("Review submitted successfully.");

  document.getElementById("reviewForm").reset();
  selectedRating = 0;
  updateStars();

  renderHome();

  setTimeout(function () {
    document.getElementById("successBox").classList.remove("show");
  }, 4000);
});
loadData();
renderHome();
updateStars();
