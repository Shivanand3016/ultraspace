// MOBILE MENU

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// LOADER

window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".loader").style.display = "none";
    }, 1700);
});


// SCROLL ANIMATIONS

if (window.gsap && window.ScrollTrigger) {

    gsap.registerPlugin(ScrollTrigger);

    gsap.from(".hero-content > *", {
        opacity: 0,
        y: 35,
        duration: 1,
        stagger: 0.2,
        delay: 1.5
    });

    gsap.utils.toArray(".service-card, .project, .process-item").forEach(item => {

        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 85%"
            },
            opacity: 0,
            y: 45,
            duration: 0.8
        });

    });

    gsap.from(".intro-content", {
        scrollTrigger: {
            trigger: ".intro-content",
            start: "top 80%"
        },
        opacity: 0,
        y: 50,
        duration: 1
    });
}

// MOBILE NAVIGATION

const menu = document.getElementById("menu");
const navigation = document.getElementById("navigation");

menu.addEventListener("click", () => {
    navigation.classList.toggle("show");
});

document.querySelectorAll("#navigation a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("show");
    });
});


// INTERACTIVE ROOM SELECTOR

const rooms = {
    living: {
        title: "Living Room",
        number: "01 / 04",
        description: "Where comfort meets contemporary elegance.",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1600"
    },

    kitchen: {
        title: "Modern Kitchen",
        number: "02 / 04",
        description: "Functionality meets sophisticated design.",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600"
    },

    bedroom: {
        title: "Private Bedroom",
        number: "03 / 04",
        description: "A personal retreat designed for relaxation.",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=1600"
    },

    dining: {
        title: "Dining Space",
        number: "04 / 04",
        description: "Beautiful moments deserve beautiful spaces.",
        image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1600"
    }
};

document.querySelectorAll(".room-btn").forEach(button => {

    button.addEventListener("click", () => {

        document.querySelectorAll(".room-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        const room = rooms[button.dataset.room];

        const image = document.getElementById("roomImage");

        image.style.opacity = "0";

        setTimeout(() => {
            image.src = room.image;
            image.onload = () => image.style.opacity = "1";
        }, 200);

        document.getElementById("roomTitle").textContent = room.title;
        document.getElementById("roomNumber").textContent = room.number;
        document.getElementById("roomDescription").textContent = room.description;

    });

});


// REVEAL ANIMATIONS

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
        }

    });

}, {threshold: 0.12});

document.querySelectorAll(
    ".service, .collection-card, .project, .process-grid > div, .stats-grid > div"
).forEach(element => {

    element.classList.add("reveal");
    observer.observe(element);

});

// PRODUCT SLIDER

const track = document.getElementById("productsTrack");

document.getElementById("nextProduct").onclick = () => {
    track.scrollBy({
        left: track.clientWidth * 0.75,
        behavior: "smooth"
    });
};

document.getElementById("prevProduct").onclick = () => {
    track.scrollBy({
        left: -track.clientWidth * 0.75,
        behavior: "smooth"
    });
};


// PROJECT FILTER

const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project[data-category]");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        projectCards.forEach(card => {

            const matches =
                filter === "all" || card.dataset.category === filter;

            card.classList.toggle("hidden", !matches);

        });

    });

});

// FAQ ACCORDION

document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

        const currentItem = button.parentElement;
        const isActive = currentItem.classList.contains("active");

        document.querySelectorAll(".faq-item").forEach(item => {
            item.classList.remove("active");
            item.querySelector("span").textContent = "+";
        });

        if (!isActive) {
            currentItem.classList.add("active");
            button.querySelector("span").textContent = "−";
        }

    });

});


// INQUIRY FORM DEMO

const inquiryForm = document.getElementById("inquiryForm");

if (inquiryForm) {

    inquiryForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("clientName").value.trim();
        const email = document.getElementById("clientEmail").value.trim();
        const type = document.getElementById("projectType").value;
        const message = document.getElementById("projectMessage").value.trim();

        if (!name || !email || !type || !message) {
            return;
        }

        document.getElementById("formMessage").textContent =
            "Demo only: Your form is ready. Connect it to the company's email or CRM before launch.";

        inquiryForm.reset();

    });

}

// =========================
// SCROLL EFFECTS
// =========================

const navbar = document.querySelector(".nav");
const progressBar = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    // Navbar background
    if (navbar) {
        navbar.classList.toggle("scrolled", scrollTop > 50);
    }

    // Scroll progress
    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (progressBar) {
        progressBar.style.width = progress + "%";
    }

    // Back to top visibility
    if (backToTop) {
        backToTop.classList.toggle("visible", scrollTop > 500);
    }

});


// BACK TO TOP BUTTON

if (backToTop) {
    backToTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}


// CLOSE MOBILE MENU AFTER CLICKING A LINK

document.querySelectorAll("#navigation a").forEach(link => {

    link.addEventListener("click", () => {

        const navigation = document.getElementById("navigation");
        const menuButton = document.getElementById("menu");

        if (navigation) {
            navigation.classList.remove("active");
        }

        if (menuButton) {
            menuButton.classList.remove("active");
        }

    });

});