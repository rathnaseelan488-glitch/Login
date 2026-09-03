const baseUrl = "http://localhost:8081";


// =============================
// LOGIN
// =============================

async function login() {

    const email =
        document.getElementById("loginEmail")
        .value
        .trim();

    const password =
        document.getElementById("loginPassword")
        .value;


    const message =
        document.getElementById("loginMsg");


    // Clear old message

    message.innerText = "";



    // Validation

    if (!email || !password) {

        message.innerText =
            "Please enter email and password.";

        message.style.color = "red";

        return;
    }



    try {

        const response = await fetch(
            `${baseUrl}/login`,
            {

                method: "POST",

                headers: {

                    "Content-Type":
                        "application/json"

                },

                body: JSON.stringify({

                    email: email,

                    password: password

                })

            }
        );


        const result =
            await response.text();


        // Show backend message

        message.innerText = result;



        if (response.ok) {

            message.style.color =
                "#16a34a";


            // Save user email

            localStorage.setItem(
                "userEmail",
                email
            );


            // Go to dashboard

            setTimeout(function () {

                window.location.href =
                    "../dashboard.html";

            }, 500);

        }
        else {

            message.style.color =
                "red";

        }

    }
    catch (error) {

        console.error(error);

        message.innerText =
            "Unable to connect to server.";

        message.style.color =
            "red";
    }
}



// =============================
// SHOW / HIDE PASSWORD
// =============================

function togglePassword() {

    const password =
        document.getElementById(
            "loginPassword"
        );


    const icon =
        document.getElementById(
            "eyeIcon"
        );


    if (password.type === "password") {

        password.type = "text";

        icon.classList.remove(
            "fa-eye"
        );

        icon.classList.add(
            "fa-eye-slash"
        );

    }
    else {

        password.type = "password";

        icon.classList.remove(
            "fa-eye-slash"
        );

        icon.classList.add(
            "fa-eye"
        );

    }

}