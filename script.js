function registerUser() {
    let user = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        dob: document.getElementById("dob").value,
        number: document.getElementById("number").value
    };

    localStorage.setItem("user", JSON.stringify(user));
    console.log(localStorage.getItem("user"));

    displayUser();
}

function displayUser() {
    let savedData = localStorage.getItem("user");
    if (!savedData) return;

    let user = JSON.parse(savedData);

    if (user.name) {
        document.getElementById("welcome").innerText = "Welcome " + user.name;
    }
    if (user.email) {
        document.getElementById("displayEmail").innerText = "Your email is " + user.email;
    }
    if (user.number) {
        document.getElementById("displayNumber").innerText = "Your Number is " + user.number;
    }
    if (user.dob) {
        document.getElementById("displayDob").innerText = "Your DoB is " + user.dob;
    }
}

displayUser();
