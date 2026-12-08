var reviews = JSON.parse(localStorage.getItem("reviews")) || [
  { id: 1, customerName: "Priya Nair", email: "priya@example.com", productName: "Wireless Headphones", rating: 5, description: "Very clear sound and comfortable to wear.", date: "2026-02-14" },
  { id: 2, customerName: "Rohan Verma", email: "rohan@example.com", productName: "Java Programming Course", rating: 4, description: "Good examples and easy explanations.", date: "2026-02-18" },
  { id: 3, customerName: "Sneha Kulkarni", email: "sneha@example.com", productName: "Cloud Backup Service", rating: 3, description: "Works well, but setup took a little time.", date: "2026-02-21" }
];

function saveReviews() {
  localStorage.setItem("reviews", JSON.stringify(reviews));
}

function getNextId() {
  var maxId = 0;
  for (var i = 0; i < reviews.length; i++) {
    if (reviews[i].id > maxId) {
      maxId = reviews[i].id;
    }
  }
  return maxId + 1;
}

function getToday() {
  var d = new Date();
  var month = d.getMonth() + 1;
  var day = d.getDate();
  if (month < 10) month = "0" + month;
  if (day < 10) day = "0" + day;
  return d.getFullYear() + "-" + month + "-" + day;
}

function getAverage() {
  if (reviews.length === 0) {
    return 0;
  }
  var total = 0;
  for (var i = 0; i < reviews.length; i++) {
    total += reviews[i].rating;
  }
  return total / reviews.length;
}

function showPage(pageName) {
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("active");
  }
  document.getElementById(pageName).classList.add("active");

  var links = document.querySelectorAll(".nav-link");
  for (var j = 0; j < links.length; j++) {
    links[j].classList.toggle("active", links[j].getAttribute("data-page") === pageName);
  }

  document.getElementById("navList").classList.remove("open");
  window.scrollTo(0, 0);

  if (pageName === "view") {
    showReviewList();
  }
  if (pageName === "admin") {
    showAdminPage();
  }
}

document.addEventListener("click", function (event) {
  var pageButton = event.target.closest("[data-page]");
  if (pageButton) {
    event.preventDefault();
    showPage(pageButton.getAttribute("data-page"));
  }

  var deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) {
    var id = Number(deleteButton.getAttribute("data-delete"));
    if (confirm("Are you sure you want to delete this review?")) {
      deleteReview(id);
    }
  }
});

document.getElementById("menuBtn").addEventListener("click", function () {
  document.getElementById("navList").classList.toggle("open");
});

function deleteReview(id) {
  var remaining = [];
  for (var i = 0; i < reviews.length; i++) {
    if (reviews[i].id !== id) {
      remaining.push(reviews[i]);
    }
  }
  reviews = remaining;
  saveReviews();
  showReviewList();
  showAdminPage();
}

function showError(fieldId, message) {
  document.getElementById(fieldId).classList.add("invalid");
  document.getElementById(fieldId + "Error").textContent = message;
}

function clearError(fieldId) {
  document.getElementById(fieldId).classList.remove("invalid");
  document.getElementById(fieldId + "Error").textContent = "";
}

function clearAllErrors() {
  var fields = ["customerName", "email", "productName", "rating", "description"];
  for (var i = 0; i < fields.length; i++) {
    clearError(fields[i]);
  }
}

function validateForm() {
  clearAllErrors();
  var valid = true;

  var name = document.getElementById("customerName").value.trim();
  var email = document.getElementById("email").value.trim();
  var product = document.getElementById("productName").value.trim();
  var rating = document.getElementById("rating").value;
  var description = document.getElementById("description").value.trim();

  if (name.length < 2) {
    showError("customerName", "Please enter a name (at least 2 characters).");
    valid = false;
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showError("email", "Please enter a valid email address.");
    valid = false;
  }

  if (product === "") {
    showError("productName", "Please enter the product or service name.");
    valid = false;
  }

  if (rating === "") {
    showError("rating", "Please select a rating from 1 to 5.");
    valid = false;
  }

  if (description.length < 10) {
    showError("description", "Please write at least 10 characters.");
    valid = false;
  }

  return valid;
}

document.getElementById("reviewForm").addEventListener("submit", function (event) {
  event.preventDefault();

  if (!validateForm()) {
    return;
  }

  reviews.push({
    id: getNextId(),
    customerName: document.getElementById("customerName").value.trim(),
    email: document.getElementById("email").value.trim(),
    productName: document.getElementById("productName").value.trim(),
    rating: Number(document.getElementById("rating").value),
    description: document.getElementById("description").value.trim(),
    date: getToday()
  });
  saveReviews();

  this.reset();
  clearAllErrors();

  var message = document.getElementById("successMessage");
  message.classList.remove("hidden");
  setTimeout(function () {
    message.classList.add("hidden");
  }, 4000);
});

document.getElementById("clearBtn").addEventListener("click", function () {
  document.getElementById("reviewForm").reset();
  clearAllErrors();
  document.getElementById("successMessage").classList.add("hidden");
});

function showReviewList() {
  var container = document.getElementById("reviewList");

  if (reviews.length === 0) {
    container.innerHTML = '<p class="empty-text">No reviews yet. Please add a review.</p>';
    return;
  }

  var html = "";
  for (var i = 0; i < reviews.length; i++) {
    var r = reviews[i];
    html += '<div class="review-card">' +
      '<h3>' + r.productName + '</h3>' +
      '<div class="meta">By ' + r.customerName + ' on ' + r.date + '</div>' +
      '<div><span class="badge">Rating: ' + r.rating + ' / 5</span></div>' +
      '<p class="comment">' + r.description + '</p>' +
      '<div class="review-footer">' +
        '<span class="meta">' + r.email + '</span>' +
        '<button class="btn-danger" data-delete="' + r.id + '">Delete</button>' +
      '</div>' +
    '</div>';
  }
  container.innerHTML = html;
}

function showAdminPage() {
  document.getElementById("totalReviews").textContent = reviews.length;
  document.getElementById("averageRating").textContent = getAverage().toFixed(1) + " / 5";

  var tbody = document.getElementById("adminTableBody");

  if (reviews.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No reviews available.</td></tr>';
    return;
  }

  var html = "";
  for (var i = 0; i < reviews.length; i++) {
    var r = reviews[i];
    html += "<tr>" +
      "<td>" + r.id + "</td>" +
      "<td>" + r.customerName + "<br><small>" + r.email + "</small></td>" +
      "<td>" + r.productName + "</td>" +
      "<td>" + r.rating + "</td>" +
      "<td>" + r.description + "</td>" +
      '<td><button class="btn-danger" data-delete="' + r.id + '">Delete</button></td>' +
    "</tr>";
  }
  tbody.innerHTML = html;
}

saveReviews();
showReviewList();
showAdminPage();
