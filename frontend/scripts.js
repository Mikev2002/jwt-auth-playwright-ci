document.addEventListener("DOMContentLoaded", () => {
  // -----------------------
  // REGISTER
  // -----------------------
  const registerBtn = document.getElementById("register-btn");

  if (registerBtn) {
    registerBtn.addEventListener("click", async () => {
      const email = document.getElementById("register-email").value;
      const password = document.getElementById("register-password").value;
      const confirm = document.getElementById("register-confirm").value;
      const message = document.getElementById("register-message");

      try {
        const res = await fetch("http://localhost:8000/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password, confirm })
        });

        const data = await res.json();

        if (res.ok) {
          // ✅ Successful registration
          message.textContent = data.detail || "Registered successfully";
        } else {
          // 🔴 Handle validation errors (from Pydantic)
          if (Array.isArray(data.detail)) {
            message.textContent = data.detail.map(e => e.msg).join(", ");
          } else {
            // 🔴 Other API error
            message.textContent = data.detail || "Registration failed.";
          }
        }

      } catch (error) {
        message.textContent = "Could not connect to server.";
      }
    });
  }

  // -----------------------
  // LOGIN
  // -----------------------
  const loginBtn = document.getElementById("login-btn");

  if (loginBtn) {
    loginBtn.addEventListener("click", async () => {
      const email = document.getElementById("login-email").value;
      const password = document.getElementById("login-password").value;
      const message = document.getElementById("login-message");

      try {
        const res = await fetch("http://localhost:8000/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email, password })
        });

        const data = await res.json();

        if (res.ok) {
          // ✅ Successful login
          message.textContent = data.detail || "Logged in successfully";
        } else {
          // 🔴 Handle errors
          if (Array.isArray(data.detail)) {
            message.textContent = data.detail.map(e => e.msg).join(", ");
          } else {
            message.textContent = data.detail || "Login failed.";
          }
        }

      } catch (error) {
        message.textContent = "Could not connect to server.";
      }
    });
  }
});
