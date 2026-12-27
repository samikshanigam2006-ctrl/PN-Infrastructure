/* ================= LOGIN ================= */

function openLogin() {

    document.getElementById("signupModal")
        .classList.remove("active");

    document.getElementById("loginModal")
        .classList.add("active");

}


/* ================= SIGN UP ================= */

function openSignup() {

    document.getElementById("loginModal")
        .classList.remove("active");

    document.getElementById("signupModal")
        .classList.add("active");

}


/* ================= CLOSE MODAL ================= */

function closeModal() {

    document.getElementById("loginModal")
        .classList.remove("active");

    document.getElementById("signupModal")
        .classList.remove("active");

}


/* ================= SWITCH LOGIN ================= */

function switchToLogin() {

    openLogin();

}


/* ================= SWITCH SIGNUP ================= */

function switchToSignup() {

    openSignup();

}


/* ================= CLICK OUTSIDE MODAL ================= */

window.addEventListener("click", function(event) {

    const loginModal =
        document.getElementById("loginModal");

    const signupModal =
        document.getElementById("signupModal");


    if (event.target === loginModal) {

        closeModal();

    }


    if (event.target === signupModal) {

        closeModal();

    }

});


/* ================= ESCAPE KEY ================= */

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        closeModal();

    }

});


/* ================= SIGN UP FORM ================= */

document.getElementById("signupForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("signupName").value;

        const email =
            document.getElementById("signupEmail").value;

        const password =
            document.getElementById("signupPassword").value;


        if (password.length < 6) {

            alert("Password must be at least 6 characters.");

            return;

        }


        /*
           Demo only:
           Data is stored locally in browser.
           This is NOT secure authentication.
        */

        localStorage.setItem(
            "pnUserName",
            name
        );

        localStorage.setItem(
            "pnUserEmail",
            email
        );

        localStorage.setItem(
            "pnUserPassword",
            password
        );


        alert(
            "Account created successfully! You can now login."
        );


        document.getElementById("signupForm")
            .reset();


        openLogin();

    });



/* ================= LOGIN FORM ================= */

document.getElementById("loginForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const email =
            document.getElementById("loginEmail").value;

        const password =
            document.getElementById("loginPassword").value;


        const savedEmail =
            localStorage.getItem("pnUserEmail");

        const savedPassword =
            localStorage.getItem("pnUserPassword");


        if (
            email === savedEmail &&
            password === savedPassword
        ) {

            const name =
                localStorage.getItem("pnUserName");


            alert(
                "Welcome back, " +
                name +
                "!"
            );


            document.getElementById("loginForm")
                .reset();


            closeModal();

        } else {

            alert(
                "Invalid email or password."
            );

        }

    });



/* ================= CONTACT FORM ================= */

document.getElementById("contactForm")
    .addEventListener("submit", function(event) {

        event.preventDefault();


        const name =
            document.getElementById("contactName").value;

        const email =
            document.getElementById("contactEmail").value;

        const phone =
            document.getElementById("contactPhone").value;

        const message =
            document.getElementById("contactMessage").value;


        /*
           This opens the user's email application.
           Replace the email address with the company's
           actual email address before publishing.
        */

        const companyEmail =
            "info@pninfrastructure.com";


        const subject =
            encodeURIComponent(
                "New Website Enquiry from " + name
            );


        const body =
            encodeURIComponent(
                "Name: " + name +
                "\nEmail: " + email +
                "\nPhone: " + phone +
                "\n\nMessage:\n" + message
            );


        window.location.href =
            "mailto:" +
            companyEmail +
            "?subject=" +
            subject +
            "&body=" +
            body;

    });