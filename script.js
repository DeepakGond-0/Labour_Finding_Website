document.getElementById("year").textContent = new Date().getFullYear();

document.querySelectorAll("form").forEach((form) => {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Signup successful! We'll contact you soon");
    form.reset();
  });
});