function signupUser() {
  let user = document.getElementById("signupUsername").value;
  let pass = document.getElementById("signupPassword").value;

  if (pass.length < 6) {
    alert("Password must be at least 6 characters.");
    return false;
  }

  localStorage.setItem("w360_user", user);
  localStorage.setItem("w360_pass", pass);

  alert("Account created successfully 💜");
  window.location.href = "login.html";
  return false;
}

function loginUser() {
  let user = document.getElementById("loginUsername").value;
  let pass = document.getElementById("loginPassword").value;

  let storedUser = localStorage.getItem("w360_user");
  let storedPass = localStorage.getItem("w360_pass");

  if (user === storedUser && pass === storedPass) {
    localStorage.setItem("w360_loggedIn", "true");
    window.location.href = "index.html";
    return false;
  } else {
    alert("Invalid credentials ❌");
    return false;
  }
}

function checkLogin() {
  if (localStorage.getItem("w360_loggedIn") !== "true") {
    window.location.href = "login.html";
  }
}

function logout() {
  localStorage.removeItem("w360_loggedIn");
  window.location.href = "login.html";
}