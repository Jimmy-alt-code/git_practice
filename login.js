function validateLogin(email, password) {
    if (email.trim() === "" || password === "") {
        return "Invalid input";
    }

    return "Login details accepted";
}

console.log(validateLogin("", "abc123"));
console.log(validateLogin("   ", "abc123"));
console.log(validateLogin("user@example.com", "abc123"));