function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPassword(password) {
  if (typeof password !== 'string') return false;
  if (password.length < 8) return false;
  return /[A-Za-z]/.test(password) && /\d/.test(password);
}

function isValidAge(age) {
  if (typeof age !== 'number' || !Number.isInteger(age)) return false;
  return age >= 14 && age <= 120;
}

module.exports = { isValidEmail, isValidPassword, isValidAge };