let currentUser = null;

function signup() {
  const name = document.getElementById("signupName").value;
  const phone = document.getElementById("signupPhone").value;
  const pass = document.getElementById("signupPass").value;

  if (!name || !phone || !pass) {
    showMessage("Fill all signup fields!");
    return;
  }

  const users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[phone]) {
    showMessage("User already exists!");
    return;
  }

  users[phone] = { name, pass };
  localStorage.setItem("users", JSON.stringify(users));
  showMessage("Signup successful! You can login now.");
}

async function login() {
  const phone = document.getElementById("loginPhone").value;
  const pass = document.getElementById("loginPass").value;

  const users = JSON.parse(localStorage.getItem("users")) || {};
  if (!users[phone]) {
    showMessage("User not found!");
    return;
  }
  if (users[phone].pass !== pass) {
    showMessage("Wrong password!");
    return;
  }

  const res = await fetch("/send-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone })
  });
  const data = await res.json();
  showMessage(data.message || data.error);

  if (data.success) {
    currentUser = phone;
    document.getElementById("otpSection").style.display = "block";
  }
}

async function verifyOTP() {
  const otp = document.getElementById("otpInput").value;
  const res = await fetch("/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone: currentUser, otp })
  });
  const data = await res.json();
  showMessage(data.message);
}

async function sendCustomSMS() {
  const phone = document.getElementById("smsPhone").value;
  const text = document.getElementById("smsText").value;

  const res = await fetch("/send-sms", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ phone, text })
  });
  const data = await res.json();
  showMessage(data.message || data.error);
}

function showMessage(msg) {
  document.getElementById("message").textContent = msg;
}