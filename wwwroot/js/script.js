const cards = document.querySelectorAll(".entireCard")
cards.forEach(function (card) {
    const front = card.querySelector(".front");
    const back = card.querySelector(".back");
    const dropdown = card.querySelector(".dropdown");
    const button = card.querySelector(".button");
    const flipCard = card.querySelector(".card");

    card.addEventListener("click", function () {
        flipCard.classList.toggle("flipped");
        dropdown.classList.remove("open");
    });

    button.addEventListener("click", function (event) {
        event.stopPropagation();

        dropdown.classList.toggle("open");
    });

    dropdown.addEventListener("click", function (event) {
        event.stopPropagation();
    });
});

const programButton = document.querySelector(".programButton");
programButton.addEventListener("click", function () {
    event.stopPropagation();
    window.open("https://www.peoplesprograms.com/ourprograms","_blank");
});
const freedomClinicButton = document.querySelector(".freedomClinicButton");
freedomClinicButton.addEventListener("click", function () {
    event.stopPropagation();
    window.open("https://www.freedomcommunityclinic.org/", "_blank");
});
const teachingButton = document.querySelector(".teachingButton");
teachingButton.addEventListener("click", function () {
    event.stopPropagation();
    window.open("https://www.teachingforblacklives.org/", "_blank");
});
const movementButton = document.querySelector(".movementButton");
movementButton.addEventListener("click", function () {
    event.stopPropagation();
    window.open("https://m4bl.org/", "_blank");
});