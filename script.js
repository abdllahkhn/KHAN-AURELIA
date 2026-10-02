document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       MOBILE MENU
    ========================= */

    const menuButton = document.querySelector(".menu-toggle");
    const mobileMenu = document.querySelector(".mobile-menu");

    if (menuButton && mobileMenu) {

        menuButton.addEventListener("click", function () {

            mobileMenu.classList.toggle("open");

        });

        const mobileLinks = mobileMenu.querySelectorAll("a");

        mobileLinks.forEach(function (link) {

            link.addEventListener("click", function () {

                mobileMenu.classList.remove("open");

            });

        });

    }


    /* =========================
       CONTACT FORM
    ========================= */

    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm) {

        contactForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const project =
                document.getElementById("project").value;

            const message =
                document.getElementById("message").value.trim();


            if (!name || !email || !message) {

                formMessage.textContent =
                    "PLEASE COMPLETE THE REQUIRED FIELDS.";

                return;

            }


            const recipient =
                "khan.3bdullah@gmail.com";


            const subject =
                encodeURIComponent(
                    "New Khan Aurelia Project Enquiry"
                );


            const body =
                encodeURIComponent(

                    "Name: " + name +
                    "\nEmail: " + email +
                    "\nPhone: " + phone +
                    "\nProject Type: " + project +
                    "\n\nProject Details:\n" + message

                );


            formMessage.textContent =
                "OPENING YOUR EMAIL APPLICATION...";


            window.location.href =
                "mailto:" +
                recipient +
                "?subject=" +
                subject +
                "&body=" +
                body;

        });

    }

});