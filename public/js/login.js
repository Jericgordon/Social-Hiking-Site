const login_form = document.querySelector("#login-form");
login_form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const display_name = document.querySelector("#display_name").value;
  const email = document.querySelector("#email").value;
  const password = document.querySelector("#password").value;
  try {
    const response = await fetch("/api/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ display_name, email, password }),
    });

    const result = await response.json();

    if (result.success) {
      alert("Login successful!!!");
      window.location.href = "/profile.html";
    } else {
      alert(result.message);
    }
  } catch (error) {
    console.error("Login failed:", error.message);
  }
});
