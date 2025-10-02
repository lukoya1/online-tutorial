 function register() {
      let name = document.getElementById("regName").value;
      let email = document.getElementById("regEmail").value;
      let password = document.getElementById("regPassword").value;

      if (name && email && password) {
        localStorage.setItem("userName", name);
        localStorage.setItem("userEmail", email);
        localStorage.setItem("userPassword", password);
        alert("Registration successful! Please log in.");
        window.location.href = "login.html"; // redirect to login page
      } else {
        alert("Please fill all fields!");
      }
    }