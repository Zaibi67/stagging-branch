// This is a front-end learning demo. It does not provide secure real authentication.
document.querySelectorAll("#year").forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const signupForm = document.querySelector("#signupForm");
if (signupForm) {
  signupForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.querySelector("#signupName").value.trim();
    const email = document.querySelector("#signupEmail").value.trim().toLowerCase();
    const password = document.querySelector("#signupPassword").value;
    const message = document.querySelector("#signupMessage");

    if (name.length < 2 || password.length < 6) {
      showMessage(message, "Please enter a name and a password with at least 6 characters.", false);
      return;
    }

    const users = JSON.parse(localStorage.getItem("simpleSiteUsers") || "[]");
    if (users.some((user) => user.email === email)) {
      showMessage(message, "This email is already registered. Please log in.", false);
      return;
    }

    // Demo only: never store real passwords in localStorage in a production app.
    users.push({ name, email, password });
    localStorage.setItem("simpleSiteUsers", JSON.stringify(users));
    showMessage(message, "Account created! You can now log in.", true);
    signupForm.reset();
  });
}

const loginForm = document.querySelector("#loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.querySelector("#loginEmail").value.trim().toLowerCase();
    const password = document.querySelector("#loginPassword").value;
    const message = document.querySelector("#loginMessage");
    const users = JSON.parse(localStorage.getItem("simpleSiteUsers") || "[]");
    const user = users.find((item) => item.email === email && item.password === password);

    if (!user) {
      showMessage(message, "Email or password is incorrect. Try signing up first.", false);
      return;
    }

    showMessage(message, `Welcome back, ${user.name}! Login successful (demo).`, true);
    loginForm.reset();
  });
}

function showMessage(element, text, success) {
  element.textContent = text;
  element.className = success ? "form-message success" : "form-message error";
}
