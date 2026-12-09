const form = document.getElementById("contactForm");
if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    console.log("Form submitted");
    alert("Thank you! Your message was sent.");
  });
}
