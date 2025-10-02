function login() {
      let email = document.getElementById("loginEmail").value;
      let password = document.getElementById("loginPassword").value;

      let storedEmail = localStorage.getItem("userEmail");
      let storedPassword = localStorage.getItem("userPassword");
      let storedName = localStorage.getItem("userName");

      if (email === storedEmail && password === storedPassword) {
        alert("Login successful! Welcome " + storedName);
        // Redirect to a protected page (like dashboard.html)
        window.location.href = "content.html";
      } else {
        alert("Invalid email or password.");
      }
    }