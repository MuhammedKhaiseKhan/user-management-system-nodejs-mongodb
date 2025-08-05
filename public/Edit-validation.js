
function validateEmail(email) {
    const re = /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
    return re.test(String(email).toLowerCase());
  }
  
  function checkPassword(event) {
    event.preventDefault();
  
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");
    let name = document.getElementById("name").value; // Retrieve the value of the name input
    let email = document.getElementsByName("email")[0].value; // Retrieve the value of the email input
  
    if (name.trim().length === 0) { // Use trim to remove leading and trailing spaces
        message.textContent = "Name cannot be empty.";
        message.style.color = "red";
        return;
    }
  
    if (password.trim().length === 0) { // Use trim to remove leading and trailing spaces
        message.textContent = "Password cannot be empty.";
        message.style.color = "red";
        return;
    }
  
    if (!validateEmail(email)) {
        message.textContent = "Please enter a valid email address.";
        message.style.color = "red";
        return; 
    }
   
    console.log("Password & email verified! Submitting form..."); 
  
    document.getElementById("myForm").submit();
  }
  