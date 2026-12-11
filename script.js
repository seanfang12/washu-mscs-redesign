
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

