export const isValidName = (name) => {
  return /^[A-Za-z ]{3,30}$/.test(name);
};

export const isValidEmail = (email) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

export const isValidPassword = (password) => {
  return password.length >= 6;
};
