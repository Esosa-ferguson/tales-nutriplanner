/* ===== TEAM AUTO-SLIDER ===== */
const track = document.querySelector(".slide-track");
const slides = document.querySelectorAll(".slide");
let index = 0;

function slideWidthWithMargin() {
  return slides[0].offsetWidth + 30;
}
function updateSlidePosition() {
  track.style.transform = `translateX(-${index * slideWidthWithMargin()}px)`;
}
function autoSlide() {
  const visible =
    window.innerWidth <= 640 ? 1 : window.innerWidth <= 990 ? 2 : 3;
  if (index < slides.length - visible) {
    index++;
  } else {
    index = 0;
  }
  updateSlidePosition();
}
window.addEventListener("load", updateSlidePosition);
window.addEventListener("resize", updateSlidePosition);
setInterval(autoSlide, 3000);

/* ===== STAR RATING + SUBMIT ===== */
const stars = document.querySelectorAll("#stars span");
const reviewText = document.getElementById("reviewText");
const submitBtn = document.getElementById("submitReview");
const messageBox = document.createElement("p");
messageBox.className = "message";
submitBtn.insertAdjacentElement("afterend", messageBox);

let rating = 0;

stars.forEach((star) => {
  star.addEventListener("click", () => {
    rating = Number(star.getAttribute("data-value"));
    stars.forEach((s) => s.classList.remove("active"));
    for (let i = 0; i < rating; i++) stars[i].classList.add("active");
  });
});

submitBtn.addEventListener("click", () => {
  messageBox.style.display = "block";
  if (!reviewText.value.trim()) {
    messageBox.textContent = "Please input a review";
    messageBox.className = "message error";
  } else {
    messageBox.textContent = "Thank you for giving a review!";
    messageBox.className = "message success";
    reviewText.value = "";
    rating = 0;
    stars.forEach((s) => s.classList.remove("active"));
  }

  setTimeout(() => {
    messageBox.style.display = "none";
  }, 3000);
});
