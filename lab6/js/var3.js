const input = document.querySelector("#field");
const button = document.querySelector("#toggle");

button.addEventListener("click", () => {
  const hide = input.type === "text";
  input.type = hide ? "password" : "text";
  button.textContent = hide ? "Розкрити" : "Приховати";
});