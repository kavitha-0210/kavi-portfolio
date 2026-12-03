// MOBILE NAVIGATION
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  document.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

// CONTACT FORM - MONGODB BACKEND
const form = document.getElementById("contactForm");

if (form) {
  const responseText = document.getElementById("response");

  form.addEventListener("submit", async function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    const submitButton = form.querySelector("button");

    submitButton.disabled = true;
    submitButton.innerText = "Sending...";

    try {
      const response = await fetch("https://kavi-portfolio-1.onrender.com/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email, message })
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to send message");
      }

      responseText.innerText = "✓ Message sent successfully!";
      form.reset();

    } catch (error) {
      responseText.innerText = "Unable to send message. Please try again.";
      console.error(error);

    } finally {
      submitButton.disabled = false;
      submitButton.innerText = "Send Message ↗";
    }
  });
}
