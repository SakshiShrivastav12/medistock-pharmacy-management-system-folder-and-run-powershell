function notNull(text, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(text < 0) {
    result.innerHTML = "Invalid!";
    return false;
  }
  else if(text.trim() == "") {
    result.innerHTML = "Must be filled out!";
    return false;
  }
  result.style.display = "none";
  return true;
}

function validateName(name, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(name.trim() == "") {
    result.innerHTML = "Must be filled out!";
    return false;
  }
  result.innerHTML = "Must contain only letters!";
  for(var i = 0; i < name.length; i++)
    if(!((name[i] >= 'a' && name[i] <= 'z') || (name[i] >= 'A' && name[i] <= 'Z') || name[i] == ' '))
      return false;
  result.style.display = "none";
  return true;
}

function validateUsername(name, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(name.trim() == "") {
    result.innerHTML = "Must be filled out!";
    return false;
  }
  else if(name.indexOf(' ') >= 0) {
    result.innerHTML = "mustn't contain spaces!";
    return false;
  }
  else{
    result.style.display = "none";
    return true;
  }
}

function validatePassword(pass, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(pass.trim() == "") {
    result.innerHTML = "Must be filled out!";
    return false;
  }
  else if(pass.indexOf(' ') >= 0) {
    result.innerHTML = "mustn't contain spaces!";
    return false;
  }
  else if(pass.length < 6) {
    result.innerHTML = "must be of length 6 or more characterss!";
    return false;
  }
  else{
    result.style.display = "none";
    return true;
  }
}

function validateEmailId(email, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(email.trim() == "") {
    result.innerHTML = "Must be filled out!";
    return false;
  }
  else if(!(/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(email))) {
    result.innerHTML = "Invalid Email!";
    return false;
  }
  else {
    result.style.display = "none";
    return true;
  }
}

function roleNotNull(text, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(text == "") {
    result.innerHTML = "Must be selected!";
    return false;
  }
  else {
    result.style.display = "none";
    return true;
  }
}

function validateAadharNumber(aadhar_number, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(aadhar_number.length != 12) {
    result.innerHTML = "Must contain 12 digits!";
    return false;
  }
  else{
    result.style.display = "none";
    return true;
  }
}

function validateContactNumber(contact_number, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(contact_number.length != 10) {
    result.innerHTML = "Must contain 10 digits!";
    return false;
  }
  else {
    result.style.display = "none";
    return true;
  }
}

function validateRole(role, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(role.length <= 0) {
    result.innerHTML = "Enter role field!!";
    return false;
  }
  else if (!((role == "MANAGER") || (role == "EMPLOYEE") || (role == "NULL"))) {
    result.innerHTML = "Please enter a valid role! EMPLOYEE/MANAGER/NULL";
    return false;
  }
  else {
    result.style.display = "none";
    return true;
  }
}

function validateAddress(address, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(address.trim().length < 10) {
    result.innerHTML = "Please enter more specific address!";
    return false;
  }
  result.style.display = "none";
  return true;
}

function checkExpiry(date, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(date.trim() == "" || date.trim().length != 5 || date[2] != "/")
    result.innerHTML = "Please enter date in mm/yy format!";
  else if(date.slice(0, 2) < 1 || date.slice(0, 2) > 12)
    result.innerHTML = "Invalid month!";
  else if(new Date("20" + date.slice(3, 5), date.slice(0, 2)) < new Date()) {
    result.innerHTML = "Expired Medicine!";
    return -1;
  }
  else {
    result.style.display = "none";
    return true;
  }
  return false;
}

function checkQuantity(quantity, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(quantity < 0 || !Number.isInteger(parseFloat(quantity)))
    result.innerHTML = "Invalid quantity!";
  else {
    result.style.display = "none";
    return true;
  }
  return false;
}

function checkValue(value, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(value < 0 || value == "")
    result.innerHTML = "Invalid!";
  else {
    result.style.display = "none";
    return true;
  }
  return false;
}

function checkDate(date, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  if(date == "")
    result.innerHTML = "Mustn't be empty!!";
  else if(new Date(date) > new Date())
    result.innerHTML = "Mustn't be future date!";
  else {
    result.style.display = "none";
    return true;
  }
  return false;
}

function addCustomer() {
  document.getElementById("customer_acknowledgement").innerHTML = "";
  var customer_name = document.getElementById("customer_name");
  var contact_number = document.getElementById("customer_contact_number");
  var customer_address = document.getElementById("customer_address");
  var doctor_name = document.getElementById("customer_doctors_name");
  var doctor_address = document.getElementById("customer_doctors_address");
  if(!validateName(customer_name.value, "name_error"))
    customer_name.focus();
  else if(!validateContactNumber(contact_number.value, "contact_number_error"))
    contact_number.focus();
  else if(!validateAddress(customer_address.value, "address_error"))
    customer_address.focus();
  else if(!validateName(doctor_name.value, 'doctor_name_error'))
    doctor_name.focus();
  else if(!validateAddress(doctor_address.value, 'doctor_address_error'))
    doctor_address.focus();
  else {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        document.getElementById("customer_acknowledgement").innerHTML = xhttp.responseText;
    };
    xhttp.open("GET", "php/add_new_customer.php?name=" + customer_name.value + "&contact_number=" + contact_number.value + "&address=" + customer_address.value + "&doctor_name=" + doctor_name.value + "&doctor_address=" + doctor_address.value, true);
    xhttp.send();
  }
  return false;
}

function addEmployee() { 
  
  var employee_name = document.getElementById("employee_name");
  var employee_emailid = document.getElementById("employee_emailid");
  var employee_contact_number = document.getElementById("employee_contact_number");
  var employee_aadhar_number = document.getElementById("employee_aadhar_number");
  var employee_username = document.getElementById("employee_username");
  var employee_password = document.getElementById("employee_password");
  var role = document.querySelector('input[name="employee_role"]:checked');
  
  if(!validateName(employee_name.value, "name_error")){
    employee_name.focus();
  }
  else if(!validateEmailId(employee_emailid.value, "email_id_error")){
    employee_emailid.focus();
  }
  else if(!validateContactNumber(employee_contact_number.value, "contact_number_error")){
    employee_contact_number.focus();
  }
  else if(!validateAadharNumber(employee_aadhar_number.value, "aadhar_number_error")){
    employee_aadhar_number.focus();
  }
  else if(!validateUsername(employee_username.value, 'username_error')){
    employee_username.focus();
  }
  else if(!validatePassword(employee_password.value, 'password_error')){
    employee_password.focus();
  }
  else if(!roleNotNull(role.value, 'role_error')){
    role.focus();
  }
  else {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200){
        document.getElementById("employee_acknowledgement").innerHTML = xhttp.responseText;
      }
      else {
        document.getElementById("employee_acknowledgement").innerHTML = "Failed to Insert User. Please fill the fields correctly.";
      }
        
    };
    xhttp.open("GET", "php/add_new_employee.php?action=add_employee&name=" + employee_name.value + "&email=" + employee_emailid.value + "&contact=" + employee_contact_number.value + "&aadhar=" + employee_aadhar_number.value + "&username=" + employee_username.value + "&password=" + employee_password.value + "&role=" + role.value, true);
    xhttp.send();
    return false;
  }
}

function isEmailPresent(email, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  var button = document.getElementById("addEmployee");
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      if(xhttp.responseText == "true") {
        result.innerHTML = "Email already registered! Try different email id.";
        button.setAttribute('disabled', '');
        return true;
      }
      else if(xhttp.responseText == "false") {
        result.style.display = "none";
        button.removeAttribute('disabled');
        return false;
      }
    }
  };
  xhttp.open("GET", "php/add_new_employee.php?action=email_validate&email=" + email, true);
  xhttp.send();
}

function isContactPresent(phone, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  var button = document.getElementById("addEmployee");
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      if(xhttp.responseText == "true") {
        result.innerHTML = "Contact Number already registered! Try different number.";
        button.setAttribute('disabled', '');
        return true;
      }
      else if (xhttp.responseText == "false") {
        result.style.display = "none";
        button.removeAttribute('disabled');
        return false;
      }
    }
  };
  xhttp.open("GET", "php/add_new_employee.php?action=phone_validate&phone=" + phone, true);
  xhttp.send();
}

function isAadharPresent(aadhar, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  var button = document.getElementById("addEmployee");
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      if(xhttp.responseText == "true") {
        result.innerHTML = "Aadhar Number already registered!";
        button.setAttribute('disabled', '');
        return true;
      }
      else if(xhttp.responseText == "false") {
        result.style.display = "none";
        button.removeAttribute('disabled');
        return false;
      }
    }
  };
  xhttp.open("GET", "php/add_new_employee.php?action=aadhar_validate&aadhar=" + aadhar, true);
  xhttp.send();
}

function isUserPresent(username, error) {
  var result = document.getElementById(error);
  result.style.display = "block";
  var button = document.getElementById("addEmployee");
  var xhttp = new XMLHttpRequest();
  xhttp.onreadystatechange = function() {
    if(xhttp.readyState = 4 && xhttp.status == 200) {
      if(xhttp.responseText == "true") {
        result.innerHTML = "Username already registered! Try different username.";
        button.setAttribute('disabled', '');
        return true;
      }
      else if(xhttp.responseText == "false"){
        result.style.display = "none";
        button.removeAttribute('disabled');
        return false;
      }
    }
  };
  xhttp.open("GET", "php/add_new_employee.php?action=username_validate&username=" + username, true);
  xhttp.send();
}

function addSupplier() {
  document.getElementById("supplier_acknowledgement").innerHTML = "";
  var supplier_name = document.getElementById("supplier_name");
  var supplier_email = document.getElementById("supplier_email");
  var contact_number = document.getElementById("supplier_contact_number");
  var supplier_address = document.getElementById("supplier_address");
  if(!validateName(supplier_name.value, "name_error"))
    supplier_name.focus();
  else if(!validateContactNumber(contact_number.value, "contact_number_error"))
    contact_number.focus();
  else if(!validateAddress(supplier_address.value, "address_error"))
    supplier_address.focus();
  else {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        document.getElementById("supplier_acknowledgement").innerHTML = xhttp.responseText;
    };
    xhttp.open("GET", "php/add_new_supplier.php?name=" + supplier_name.value + "&email=" + supplier_email.value + "&contact_number=" + contact_number.value + "&address=" + supplier_address.value, true);
    xhttp.send();
  }
}

function addMedicine() {
  document.getElementById("medicine_acknowledgement").innerHTML = "";
  var name = document.getElementById("medicine_name");
  var packing = document.getElementById("packing");
  var generic_name = document.getElementById("generic_name");
  var suppliers_name = document.getElementById("suppliers_name");
  if(!notNull(name.value, "medicine_name_error"))
    name.focus();
  else if(!notNull(packing.value, "pack_error"))
    packing.focus();
  else if(!notNull(generic_name.value, "generic_name_error"))
    generic_name.focus();
  else {
    var xhttp = new XMLHttpRequest();
    xhttp.onreadystatechange = function() {
      if(xhttp.readyState = 4 && xhttp.status == 200)
        document.getElementById("medicine_acknowledgement").innerHTML = xhttp.responseText;
    };
    xhttp.open("GET", "php/add_new_medicine.php?name=" + name.value + "&packing=" + packing.value + "&generic_name=" + generic_name.value + "&suppliers_name=" + suppliers_name.value, true);
    xhttp.send();
  }
}

