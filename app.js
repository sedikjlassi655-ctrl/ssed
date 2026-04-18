// ================== CONTACT BUTTON ==================
function contact() {
  let name = "Visitor";
  let email = "sedikjlassi655@gmail.com"; // بدلها بالإيميل الحقيقي ولا input

  sendWelcomeEmail(email, name); // ✅ ترتيب صحيح

  alert("Message sent 🚀");
}

// ================== FLOATING EFFECT ==================
const cards = document.querySelectorAll(".card");

cards.forEach((card, i) => {
  card.style.animation = `float 3s ease-in-out infinite ${i * 0.5}s`;
});

const style = document.createElement("style");
style.innerHTML = `
@keyframes float {
  0% {transform: translateY(0);}
  50% {transform: translateY(-10px);}
  100% {transform: translateY(0);}
}`;
document.head.appendChild(style);

// ================== EMAILJS INIT ==================
(function () {
  emailjs.init("1tavD0_zq5klDfyWr"); // 🔑 public key متاعك
})();

// ================== SEND EMAIL ==================
function sendWelcomeEmail(userEmail, userName) {
emailjs.send("service_1whed9s", "template_m3raxkq", {
        name: "Sedik",
        email: "test@gmail.com",
        message: "Test message"
    })
    .then(function(response) {
        alert("Email sent ✅");
    }, function(error) {
        console.log(error);
        alert("Error ❌");
    });
}