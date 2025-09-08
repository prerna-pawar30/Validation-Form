document.getElementById("signup-form").addEventListener("submit", function (event) {
    event.preventDefault(); 
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();
    const confirmPassword = document.getElementById("confirm-password").value.trim();
    const Phonenumber = document.getElementById("phone-number").value.trim();
    const errorMessage = document.getElementById("error-message");
  
    
    errorMessage.textContent = "";
  
    
    if (!name) {
      errorMessage.textContent = "Name is required.";
      return;
    }
  
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
      errorMessage.textContent = "Please enter a valid email.";
      return;
    }
  
    if (password.length < 6) {
      errorMessage.textContent = "Password must be at least 6 characters long.";
      return;
    }
  
    if (password !== confirmPassword) {
      errorMessage.textContent = "Passwords do not match.";
      return;
    }
  
    if (Phonenumber.length !== 10) {
      errorMessage.textContent = "phone number must be 10 digit."
      return;
    }
    
    alert("Form submitted successfully!");
  });
  