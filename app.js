// Select elements
const signInBtn = document.querySelector("#sign-in-btn");
const signUpBtn = document.querySelector("#sign-up-btn");
const container = document.querySelector(".container");
const registerBtn = document.querySelector('.sign-in-form .btn.solid');
const loginBtn = document.querySelector('.sign-up-form .btn.solid');

// Event listeners for button clicks
signUpBtn.addEventListener("click", () => {
  container.classList.add("sign-up-mode");
});

signInBtn.addEventListener("click", () => {
  container.classList.remove("sign-up-mode");
});

// Automatically switch to Log in form when "Register" button is clicked
registerBtn.addEventListener("click", (e) => {
  e.preventDefault(); // Prevent form submission to allow for switch
  signUpBtn.click(); // Trigger the Log in form
});

// Validate and handle registration form submission
document.querySelector('.sign-in-form').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent form submission

  // Check if all fields are filled
  const inputs = this.querySelectorAll('input');
  let allFilled = true;

  inputs.forEach(input => {
    if (!input.value) {
      allFilled = false;
    }
  });

  if (allFilled) {
    // Redirect to index.html if all fields are filled
    window.location.href = "index.html"; 
  } else {
    alert("Please fill in all fields to register.");
  }
});

// Validate and handle login form submission
document.querySelector('.sign-up-form').addEventListener('submit', function(e) {
  e.preventDefault(); // Prevent form submission

  // Check if all fields are filled
  const usernameInput = this.querySelector('input[placeholder="Username"]');
  const passwordInput = this.querySelector('input[placeholder="Password"]');

  if (usernameInput.value && passwordInput.value) {
    // Redirect to index.html if fields are filled
    window.location.href = "index.html"; 
  } else {
    alert("Please fill in all fields to log in.");
  }
});
