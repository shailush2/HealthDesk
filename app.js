const API = "http://localhost:5000/api";

function login() {
  fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      email: document.getElementById("email").value,
      password: document.getElementById("password").value
    })
  })
  .then(res => res.json())
  .then(data => {
    localStorage.setItem("user", JSON.stringify(data[0]));
    window.location = "dashboard.html";
  });
}

function book() {
  const user = JSON.parse(localStorage.getItem("user"));

  fetch(`${API}/appointments/book`, {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({
      user_id: user.id,
      doctor_name: document.getElementById("doctor").value,
      date: document.getElementById("date").value
    })
  })
  .then(res => res.text())
  .then(alert);
}