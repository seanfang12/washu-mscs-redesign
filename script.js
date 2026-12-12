
// Display the next application deadline.
const today = new Date();
today.setHours(0, 0, 0, 0);

const year = today.getFullYear();
const fallDeadline = new Date(year, 2, 1);
const springDeadline = new Date(year, 9, 1);

let nextDeadline;
let entryTerm;

if (today <= fallDeadline) {
    nextDeadline = "March 1";
    entryTerm = "Fall " + year;
} else if (today <= springDeadline) {
    nextDeadline = "October 1";
    entryTerm = "Spring " + (year + 1);
} else {
    nextDeadline = "March 1";
    entryTerm = "Fall " + (year + 1);
}

document.querySelector("#next-deadline").textContent = nextDeadline;
document.querySelector("#entry-term").textContent = entryTerm;

// Open and close the mobile navigation.
const menuButton = document.querySelector("#menu-toggle");
const navigation = document.querySelector("#main-nav");

menuButton.addEventListener("click", function () {
    navigation.classList.toggle("open");

    const isOpen = navigation.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
    menuButton.textContent = isOpen ? "Close ×" : "Menu ☰";
});

// Close the menu after selecting a section.
const navLinks = document.querySelectorAll("#main-nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navigation.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.textContent = "Menu ☰";
    });
});


