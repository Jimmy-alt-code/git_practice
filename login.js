function validateLogin(email, password) {
    if (email === "" || password === "") return "Email and password are required.";

    return "Login details accepted";
}

console.log(validateLogin("", "abc123"));
console.log(validateLogin("   ", "abc123"));
console.log(validateLogin("user@example.com", "abc123"));