// Slideshow information and current position
var pictures = ["images/pasta.png", "images/salad.png", "images/dessert.png"];
var captions = ["Tomato Basil Pasta", "Garden Salad", "Berry Cheesecake"];
var descriptions = ["Illustration of tomato basil pasta", "Illustration of garden salad", "Illustration of berry cheesecake"];
var slide = 0;

function showSlide() {
    document.getElementById("slideImage").src = pictures[slide];
    document.getElementById("slideImage").alt = descriptions[slide];
    document.getElementById("slideCaption").textContent = captions[slide];
}

function nextSlide() {
    slide = slide + 1;
    if (slide >= pictures.length) {
        slide = 0;
    }
    showSlide();
}

function previousSlide() {
    slide = slide - 1;
    if (slide < 0) {
        slide = pictures.length - 1;
    }
    showSlide();
}

// Check each reservation field and calculate the meal estimate
function checkReservation() {
    var name = document.getElementById("guestName").value.trim();
    var email = document.getElementById("email");
    var date = document.getElementById("date").value;
    var time = document.getElementById("time").value;
    var guestInput = document.getElementById("guests").value;
    var guests = Number(guestInput);
    var meal = document.getElementById("meal").value;
    var result = document.getElementById("result");

    result.className = "error";

    if (name == "") {
        result.textContent = "Please enter your name.";
    } else if (email.value == "" || !email.checkValidity()) {
        result.textContent = "Please enter a valid email address.";
    } else if (date == "") {
        result.textContent = "Please choose a visit date.";
    } else if (new Date(date + "T00:00:00").getDay() == 1) {
        result.textContent = "We are closed on Mondays. Please choose another date.";
    } else if (new Date(date + "T23:59:59") < new Date()) {
        result.textContent = "Please choose today or a future date.";
    } else if (time == "") {
        result.textContent = "Please choose your arrival time.";
    } else if (guestInput == "" || guests < 1 || guests > 8 || guests % 1 != 0) {
        result.textContent = "Please enter a whole number from 1 to 8 for your guests.";
    } else if (meal == "") {
        result.textContent = "Please select a meal option.";
    } else {
        var total = guests * Number(meal);
        result.className = "success";
        result.textContent = "Thank you, " + name + "! Your group of " + guests +
            " on " + date + " at " + time + " has an estimated meal cost of $" +
            total.toFixed(2) + ". This is a preview only; no reservation was sent.";
    }

    // Do not submit information to a server for this class project
    return false;
}
