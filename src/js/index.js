var isAdmin = "false";
var userName = "";
var error = "true";

function setCookies() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      var now = new Date();
      now.setTime(parseInt(now.getTime()) + 1000 * 3600 * 24 * 2);
      var user_id = xhttp.responseText;
      var cstring = "userid=" + user_id + ";path=/;expires=" + now.toUTCString();
      document.cookie = cstring;
    }
  };

  xhttp.open("GET", "php/validateCredentials.php?action=set_userid&uname=" + userName, true);
  xhttp.send();
}

function setCookies2(){
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      var now = new Date();
      now.setTime(parseInt(now.getTime()) + 1000 * 3600 * 24 * 2);
      var pharma_id = xhttp.responseText;
      var cstring = "pharmaid=" + pharma_id + ";path=/;expires=" + now.toUTCString();
      document.cookie = cstring;
    }
  };

  xhttp.open("GET", "php/validateCredentials.php?action=set_pharmaid&uname=" + userName, true);
  xhttp.send();
}

function validate() {
  var uname = document.forms["login-form"]["username"].value;
  var pswd = document.forms["login-form"]["password"].value;
  userName = document.forms["login-form"]["username"].value;

  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200)
      isAdmin = xhttp.responseText;
  };
  xhttp.open("GET", "php/validateCredentials.php?action=is_admin&uname=" + uname + "&pswd=" + pswd, true);
  xhttp.send();
}

function validateCredentials() {
  if(isAdmin == "true") {
    setCookies();
    setCookies2();
    return true;
  }
  alert("Username or password invalid!");
  return false;
}

function validateAndSetup() {
  var pharmacy_name = document.getElementById('pharmacy_name');
  var address = document.getElementById('address');
  var email = document.getElementById('email');
  var contact_number = document.getElementById('contact_number');

  var username = document.getElementById('username');
  var password = document.getElementById('password');
  var confirm_password = document.getElementById('confirm_password');
  if(!validateName(pharmacy_name.value, 'pharmacy_name_error'))
    pharmacy_name.focus();
  else if(!validateAddress(address.value, 'address_error'))
    address.focus();
  else if(!notNull(email.value, 'email_error'))
    email.focus();
  else if(!validateContactNumber(contact_number.value, 'contact_number_error'))
    contact_number.focus();
  else if(!notNull(username.value, 'username_error'))
    username.focus();
  else if(username.value.indexOf(' ') >= 0) {
    document.getElementById('username_error').style.display = "block";
    document.getElementById('username_error').innerHTML = "mustn't contain spaces!";
    username.focus();
  }
  else if(password.value.indexOf(' ') >= 0) {
    document.getElementById('password_error').style.display = "block";
    document.getElementById('password_error').innerHTML = "mustn't contain spaces!";
    password.focus();
  }
  else if(password.value.length < 6) {
    document.getElementById('password_error').style.display = "block";
    document.getElementById('password_error').innerHTML = "must be of length 6 or more characterss!";
    password.focus();
  }
  else if(password.value != confirm_password.value) {
    document.getElementById('password_error').style.display = "none";
    document.getElementById('confirm_password_error').style.display = "block";
    document.getElementById('confirm_password_error').innerHTML = "password mismatch!";
    confirm_password.focus();
  }
  else {
    document.getElementById('confirm_password_error').style.display = "none";
    var confirmation = prompt("Please type 'CONFIRM' below to complete setup!");
    if(confirmation == "CONFIRM") {
      var xhttp = new XMLHttpRequest();
      xhttp.onreadystatechange = function() {
        if(xhttp.readyState = 4 && xhttp.status == 200)
          alert(xhttp.responseText);
      };
      xhttp.open("GET", "php/validateCredentials.php?action=store_admin_info&pharmacy_name=" + pharmacy_name.value + "&address=" + address.value + "&email=" + email.value + "&contact_number=" + contact_number.value + "&username=" + username.value + "&password=" + password.value, true);
      xhttp.send();
      return true;
    }
  }
  return false;
}

function isSetupDone() {
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200)
      xhttp.responseText;
      //alert(xhttp.responseText);
  };
  xhttp.open("GET", "php/validateCredentials.php?action=is_setup_done", false);
  xhttp.send();
  if(xhttp.responseText == "true")
    window.location.href = "http://localhost/MediStock/login.php";
}

function displayForgotPasswordForm() {
  document.getElementById("forgot-password-form").style.display = "block";
  document.getElementById("sign-up-form").style.display = "none";
  document.getElementById("login-form").style.display = "none";
}

function displayLoginForm() {
  document.getElementById("forgot-password-form").style.display = "none";
  document.getElementById("sign-up-form").style.display = "none";
  document.getElementById("login-form").style.display = "block";
}

function displayRegistrationForm() {
  document.getElementById("sign-up-form").style.display = "block";
  document.getElementById("forgot-password-form").style.display = "none";
  document.getElementById("login-form").style.display = "none";
}

function verifyEmailNumber() {
  var email = document.getElementById("email").value;
  var contact_number = document.getElementById("contact_number").value;
  var error = "false";

  if(email=="") {
    document.getElementById('email_error').style.display = "block";
    document.getElementById('email_error').innerHTML = "fill email field";
    error = "true";
  }
  else if(!(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email))) {
    document.getElementById('email_error').style.display = "block";
    document.getElementById('email_error').innerHTML = "enter a valid email id";
    error = "true";
  }
  else {
    document.getElementById('email_error').style.display = "none";
  }

  if(contact_number == "") {
    document.getElementById('phone_error').style.display = "block";
    document.getElementById('phone_error').innerHTML = "fill phone number field";
    error = "true";
  }
  else if(contact_number.toString().length < 10) {
    document.getElementById('phone_error').style.display = "block";
    document.getElementById('phone_error').innerHTML = "phone number must be of 10 digits!!";
    error = "true";
  }
  else {
    document.getElementById('phone_error').style.display = "none";
  }

  if(error == "false") {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        xhttp.responseText;
    };
    xhttp.open("GET", "php/validateCredentials.php?action=verify_email_number&email=" + email + "&contact_number=" + contact_number, false);
    xhttp.send();
    if(xhttp.responseText == "true") {
      document.getElementById("email-number-fields").style.display = "none";
      document.getElementById("username-password-fields").style.display = "block";
    }
    else
      alert("Invalid email or contact number!");
  }
} 

function registerFormValidate() {
  var fullName = document.getElementById('fullname');
  var email = document.getElementById('email1');
  var phone = document.getElementById('phone1');
  var pharmacyName = document.getElementById('pname');
  var pharmacyAddress = document.getElementById('paddress');
  var aadhar = document.getElementById('aadhar');

  if(fullName.value.length == 0) {
    document.getElementById('full_name_error').style.display = "block";
    document.getElementById('full_name_error').innerHTML = "fill name field";
    error = "true";
  }
  else {
    document.getElementById('full_name_error').style.display = "none";
    error = "false";
  }

  if(email.value.length == 0) {
    document.getElementById('email1_error').style.display = "block";
    document.getElementById('email1_error').innerHTML = "fill email field";
    error = "true";
  }
  else if(!(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email.value))) {
    document.getElementById('email1_error').style.display = "block";
    document.getElementById('email1_error').innerHTML = "enter a valid email id";
    error = "true";
  }
  else {
    document.getElementById('email1_error').style.display = "none";
    error = "false";
  }
  
  if(phone.value.toString().length == 0) {
    document.getElementById('phone1_error').style.display = "block";
    document.getElementById('phone1_error').innerHTML = "fill phone number field";
    error = "true";
  }
  else if((phone.value.toString().length < 10) || (phone.value.toString().length > 10)) {
    document.getElementById('phone1_error').style.display = "block";
    document.getElementById('phone1_error').innerHTML = "phone number must be of 10 digits!!";
    error = "true";
  }
  else {
    document.getElementById('phone1_error').style.display = "none";
    error = "false";
  }

  if(pharmacyName.value.length == 0) {
    document.getElementById('pharmacy_name_error').style.display = "block";
    document.getElementById('pharmacy_name_error').innerHTML = "fill pharmacy name field";
    error = "true";
  }
  else {
    document.getElementById('pharmacy_name_error').style.display = "none";
    error = "false";
  }

  if(pharmacyAddress.value.length == 0) {
    document.getElementById('paddress_error').style.display = "block";
    document.getElementById('paddress_error').innerHTML = "fill pharmacy name field";
    error = "true";
  }
  else if(pharmacyAddress.value.length <= 10) {
    document.getElementById('paddress_error').style.display = "block";
    document.getElementById('paddress_error').innerHTML = "please enter more specific address!";
    error = "true";
  }
  else {
    document.getElementById('paddress_error').style.display = "none";
    error = "false";
  }

  if(aadhar.value.toString().length == 0) {
    document.getElementById('aadhar_error').style.display = "block";
    document.getElementById('aadhar_error').innerHTML = "fill aadhar number field";
    error = "true";
  }
  else if((aadhar.value.toString().length < 12) || (aadhar.value.toString().length > 12)) {
    document.getElementById('aadhar_error').style.display = "block";
    document.getElementById('aadhar_error').innerHTML = "aadhar number must be of 12 digits!!";
    error = "true";
  }
  else {
    document.getElementById('aadhar_error').style.display = "none";
    error = "false";
  }
}

function registerUserForm() {
  var fullName = document.getElementById('fullname');
  var email = document.getElementById('email1');
  var phone = document.getElementById('phone1');
  var pharmacyName = document.getElementById('pname');
  var pharmacyAddress = document.getElementById('paddress');
  var aadhar = document.getElementById('aadhar');

  if(error == "false") {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        xhttp.responseText;
    };
    xhttp.open("GET", "php/validateCredentials.php?action=register_pharmacy&fullname=" + fullName.value + "&email=" + email.value + "&phone=" + phone.value + "&pharmacyName=" + pharmacyName.value + "&pharmacyAddress=" + pharmacyAddress.value + "&aadhar=" + aadhar.value, false);
    xhttp.send();

    if(xhttp.responseText == "emailpresent ") {
      document.getElementById('email1_error').style.display = "block";
      document.getElementById('email1_error').innerHTML = "email already registered! use different email.";
    }

    if(xhttp.responseText == "phonenumberpresent ") {
      document.getElementById('phone1_error').style.display = "block";
      document.getElementById('phone1_error').innerHTML = "phone number already registered! use different phone number.";
    }

    if(xhttp.responseText == "aadharpresent ") {
      document.getElementById('aadhar_error').style.display = "block";
      document.getElementById('aadhar_error').innerHTML = "aadhar number already registered! use different aadhar number.";
    }

    if(xhttp.responseText == "true") {
      alert("You'll receive your Username and Password through email after Document Verification!");
      displayLoginForm();
    }
    
    if(xhttp.responseText == "false")
      alert("Failed to Register!");

    else {
      const responseArray = xhttp.responseText.split(" ");
      for(i = 0; i < responseArray.length; i++) {
        var response = responseArray[i];
        if(response == "emailpresent") {
          document.getElementById('email1_error').style.display = "block";
          document.getElementById('email1_error').innerHTML = "email already registered! use different email.";
        }
    
        if(response == "phonenumberpresent") {
          document.getElementById('phone1_error').style.display = "block";
          document.getElementById('phone1_error').innerHTML = "phone number already registered! use different phone number.";
        }
    
        if(response == "aadharpresent") {
          document.getElementById('aadhar_error').style.display = "block";
          document.getElementById('aadhar_error').innerHTML = "aadhar number already registered! use different aadhar number.";
        }
      }
    }
  }
  else {
    alert("Please fill all fields correctly!");
  }
}

function updateUsernamePassword() {
  var username = document.getElementById('username');
  var password = document.getElementById('password');
  var confirm_password = document.getElementById('confirm_password');

  if(!notNull(username.value, 'username_error'))
    username.focus();
  else if(username.value.indexOf(' ') >= 0) {
    document.getElementById('username_error').style.display = "block";
    document.getElementById('username_error').innerHTML = "mustn't contain spaces!";
    username.focus();
  }
  else if(password.value.indexOf(' ') >= 0) {
    document.getElementById('password_error').style.display = "block";
    document.getElementById('password_error').innerHTML = "mustn't contain spaces!";
    password.focus();
  }
  else if(password.value.length < 6) {
    document.getElementById('password_error').style.display = "block";
    document.getElementById('password_error').innerHTML = "must be of length 6 or more characterss!";
    password.focus();
  }
  else if(password.value != confirm_password.value) {
    document.getElementById('password_error').style.display = "none";
    document.getElementById('confirm_password_error').style.display = "block";
    document.getElementById('confirm_password_error').innerHTML = "password mismatch!";
    confirm_password.focus();
  }
  else {
    document.getElementById('confirm_password_error').style.display = "none";
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        xhttp.responseText;
        //alert(xhttp.responseText);
    };
    xhttp.open("GET", "php/validateCredentials.php?action=update_username_password&username=" + username.value + "&password=" + password.value + "&email=" + email.value + "&contact_number=" + contact_number.value, false);
    xhttp.send();
    if(xhttp.responseText == "true") {
      alert("New username and password set successfully..");
      displayLoginForm();
    }
    else
      alert("Failed to reset password!");
  }
  return false;
}

