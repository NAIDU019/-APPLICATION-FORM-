
const form = document.getElementById("applicationForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const dob = document.getElementById("dob").value;
    const gender = document.getElementById("gender").value;
    const email = document.getElementById("email").value.trim();
    const mobile = document.getElementById("mobile").value;
    const hallticket = document.getElementById("hallticket").value.trim();
    const group = document.getElementById("group").value;
    const year = document.getElementById("year").value;
    const exam = document.getElementById("exam").value;
    const language = document.getElementById("language").value;

    if (!/^[0-9]{10}$/.test(mobile)) {
        alert("Please enter a valid 10-digit mobile number.");
        return;
    }

    if (new Date(dob) > new Date()) {
        alert("Date of birth cannot be in the future.");
        return;
    }

    const photo = document.getElementById("photo").files[0];
    const signature = document.getElementById("signature").files[0];

    if (!photo || !signature) {
        alert("Please select both document files.");
        return;
    }

    const details = `
APPLICATION SUMMARY

Student Name: ${name}
Date of Birth: ${dob}
Gender: ${gender}
Email: ${email}
Mobile: ${mobile}

Hall Ticket Number: ${hallticket}
Intermediate Group: ${group}
Passing Year: ${year}

Examination: ${exam}
Language: ${language}

Photograph: ${photo.name}
Signature: ${signature.name}

Status: Demo application completed.
`;

    document.getElementById("summary").textContent = details;

    document.getElementById("result").hidden = false;

    document.getElementById("result").scrollIntoView({
        behavior: "smooth"
    });

    alert("Demo application completed successfully!");
});

form.addEventListener("reset", function() {
    document.getElementById("result").hidden = true;
});
