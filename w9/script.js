function login() {

 let email = document.getElementById("loginEmail").value;

 let pass = document.getElementById("loginPassword").value;

 let valid = true;

 document.getElementById("loginEmailError").innerHTML = "";
 document.getElementById("loginPassError").innerHTML = "";

 let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

 if (email == "") {
     document.getElementById("loginEmailError").innerHTML = "Email required";
     valid = false;
 }
 else if (!emailPattern.test(email)) {
     document.getElementById("loginEmailError").innerHTML = "Invalid email";
     valid = false;
 }

 if (pass == "") {
     document.getElementById("loginPassError").innerHTML = "Password required";
     valid = false;
 }
 else if (!passwordPattern.test(pass)) {
     document.getElementById("loginPassError").innerHTML =
         "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number";
     valid = false;
 }

 if (valid) {
     alert("Login Successful!");
 }

 return false;
}

function register() {

 let name = document.getElementById("name").value;

 let email = document.getElementById("email").value;

 let pass = document.getElementById("password").value;

 let valid = true;

 document.getElementById("nameError").innerHTML = "";
 document.getElementById("emailError").innerHTML = "";
 document.getElementById("passError").innerHTML = "";

 if (name == "") {
     document.getElementById("nameError").innerHTML = "Name required";
     valid = false;
 }

 let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

 if (!pattern.test(email)) {
     document.getElementById("emailError").innerHTML = "Invalid email";
     valid = false;
 }

 let passwordPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;

 if (!passwordPattern.test(pass)) {
     document.getElementById("passError").innerHTML =
         "Password must contain at least 8 characters, one uppercase letter, one lowercase letter, and one number";
     valid = false;
 }

 if (valid) {
     alert("Registration Successful!");
 }

 return false;
}