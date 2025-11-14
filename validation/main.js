const form = document.getElementById("registerForm");
const inputs = form.querySelectorAll("input");
const submitBtn = document.getElementById("submitBtn");
const popup = document.getElementById("popup");
const closePopup = document.getElementById("closePopup");
function validateName(name) {
  const regex = /^[A-Za-zÀ-ỹà-ỹ\s]+$/u;
  return regex.test(name.trim());
}
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}
function validatePassword(pw) {
  const regex = /^(?=.*[a-z])(?=.*[A-Z]).(?=.*[0-9]){8,32}$/;
  return regex.test(pw);
}
function showError(input, message) {
  const error = input.nextElementSibling;
  error.textContent = message;
}
function clearError(input) {
  const error = input.nextElementSibling;
  error.textContent = "";
}
function checkForm() {
  let valid = true;
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const password = form.password.value;
  const confirm = form.confirmPassword.value;
  if (!validateName(name)) {
    showError(form.name, "Tên không hợp lệ!");
    valid = false;
  } else clearError(form.name);
  if (!validateEmail(email)) {
    showError(form.email, "Email không hợp lệ!");
    valid = false;
  } else clearError(form.email);
  if (!validatePassword(password)) {
    showError(
      form.password,
      "Mật khẩu 8-32 ký tự, ít nhất 1 chữ hoa & 1 chữ thường"
    );
    valid = false;
  } else clearError(form.password);
  if (password !== confirm || confirm === "") {
    showError(form.confirmPassword, "Mật khẩu không khớp!");
    valid = false;
  } else clearError(form.confirmPassword);
  submitBtn.disabled = !valid;
  return valid;
}
inputs.forEach((input) => {
  input.addEventListener("input", checkForm);
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (checkForm()) {
    popup.style.display = "flex";
    form.reset();
    submitBtn.disabled = true;
  }
});
closePopup.addEventListener("click", () => {
  popup.style.display = "none";
});
