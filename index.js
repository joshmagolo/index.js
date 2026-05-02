//Creating a login tracker to track user logins
function createLoginTracker(user) {
  let attempts = 0;
  const maxAttempts = 3;

  return (password) => {
    if (attempts >= maxAttempts) {
      return 'Account locked due to too many failed login attempts';
    }

    if (password === user.password) {
      return 'Login successful';
    }

    attempts++;
    return `Attempt ${attempts}: Login failed`;
  };
}
//Function Testing

module.exports = {
  createLoginTracker
};


const login = createLoginTracker("josh", "qwerty");

console.log(login("josh", "wrong")) // failed
console.log(login("josh","wrong")); // failed
console.log(login("josh","wrong")); // failed
console.log(login("josh", "qwerty")); // locked
