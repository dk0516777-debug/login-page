const loginBtn = document.getElementById("loginBtn");
const signupBtn = document.getElementById("signupBtn");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

loginBtn.addEventListener("click", () => {

    loginForm.classList.remove("hide");
    signupForm.classList.add("hide");

    loginBtn.classList.add("active");
    signupBtn.classList.remove("active");

});

signupBtn.addEventListener("click", () => {

    signupForm.classList.remove("hide");
    loginForm.classList.add("hide");

    signupBtn.classList.add("active");
    loginBtn.classList.remove("active");

});