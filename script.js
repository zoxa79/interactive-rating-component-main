const cardOne = document.querySelector(".container");
const cardTwo = document.querySelector(".selected-state");
const submitBtn = document.querySelector("#submit-btn");
const ratingNumbers = document.querySelectorAll(".rate-number");
const ratingDisplay = document.querySelector("#rating-number");

let selectedRating = null;

ratingNumbers.forEach((button) => {
  button.addEventListener("click", (e) => {
    ratingNumbers.forEach((btn) => {
      btn.classList.remove("active");
    });

    e.target.classList.add("active");

    selectedRating = e.target.textContent;
  });
});

submitBtn.addEventListener("click", (e) => {
  if (selectedRating) {
    ratingDisplay.textContent = selectedRating;
    cardOne.style.display = "none";
    cardTwo.style.display = "block";
  } else {
    alert("Please choose number");
  }
});
