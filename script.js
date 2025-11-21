const slideBtn = document.getElementById("slidebtn");
const slide = document.getElementById("slide");
const title = document.getElementById("h1_title");
const text = document.getElementById("h3_text");
let login = true;

slideBtn.addEventListener("click", function () {
  if (login) {
    slide.classList.add("slide--signup");
    title.innerHTML = "Already have an account?";
    text.innerHTML = "Sign in to your account!";
    slideBtn.value = "Sign in";
    login = false;
  } else {
    slide.classList.remove("slide--signup");
    title.innerHTML = "Don't have an account?";
    text.innerHTML = "Sign up to get started!";
    slideBtn.value = "Sign up";
    login = true;
  }
});
