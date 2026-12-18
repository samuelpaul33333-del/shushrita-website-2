/* ===== SETTING =====
   Paste your Formspree form link between the quotes, for example:
   var FORM_ENDPOINT = "https://formspree.io/f/abcdwxyz";
   While it is empty, the form opens the visitor's email app instead. */
var FORM_ENDPOINT = "";
var CLIENT_EMAIL = "infosushritha@gmail.com";

(function () {
  /* Mobile menu */
  var menu = document.getElementById("menu");
  var btn = document.querySelector(".menu-btn");
  function closeMenu() {
    menu.classList.remove("open");
    btn.setAttribute("aria-expanded", "false");
    btn.textContent = "Menu";
  }
  btn.addEventListener("click", function () {
    var open = menu.classList.toggle("open");
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  });
  menu.addEventListener("click", function (e) { if (e.target.closest("a")) closeMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeMenu(); });

  /* Footer year */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  /* Card rail buttons (Home page) */
  var rail = document.querySelector(".rail");
  if (rail) {
    document.querySelectorAll(".arrows button").forEach(function (b) {
      b.addEventListener("click", function () {
        var step = rail.querySelector("li").getBoundingClientRect().width + 16;
        rail.scrollBy({ left: Number(b.getAttribute("data-dir")) * step, behavior: "smooth" });
      });
    });
  }

  /* Contact form (Contact page) */
  var form = document.getElementById("contact-form");
  if (!form) return;
  var status = document.getElementById("form-status");
  var send = form.querySelector("button[type=submit]");

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name")).trim();
    var email = String(data.get("email")).trim();
    var message = String(data.get("message")).trim();

    if (!name || !email || !message) {
      status.textContent = "Please fill in your name, email and message.";
      return;
    }

    if (!FORM_ENDPOINT) {
      location.href = "mailto:" + CLIENT_EMAIL +
        "?subject=" + encodeURIComponent("Website enquiry from " + name) +
        "&body=" + encodeURIComponent(message + "\n\nName: " + name + "\nEmail: " + email);
      status.textContent = "Your email app should open. Press send there. If nothing opens, email " + CLIENT_EMAIL + ".";
      return;
    }

    send.disabled = true;
    status.textContent = "Sending...";
    fetch(FORM_ENDPOINT, { method: "POST", body: data, headers: { Accept: "application/json" } })
      .then(function (res) {
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        status.textContent = "Message sent. We will get back to you soon.";
      })
      .catch(function () {
        status.textContent = "Message not sent. Please email " + CLIENT_EMAIL + " or call us.";
      })
      .then(function () { send.disabled = false; });
  });
})();
