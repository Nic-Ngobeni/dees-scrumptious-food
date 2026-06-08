function order(item) {
    const phone = "27XXXXXXXXX"; // Replace with Dee's WhatsApp number

    const message = `Hi, I'd like to order ${item} from Dee's Scrumptious Food.`;

    const whatsappURL =
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank");
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {
            target.scrollIntoView({
                behavior: "smooth"
            });
        }
    });
});

// Welcome message in browser console
console.log("Welcome to Dee's Scrumptious Food!");
