function validateLogin(email, password) {

    if (email.trim() === "" || password === "") {
        return "Email and password are required.";
    }
           return "login details successful";
}
    

console.log(validateLogin("", "abc123"));
console.log(validateLogin("   ", "abc123"));
console.log(validateLogin("user@example.com", "abc123"));