const enterBtn = document.getElementById("enterBtn");
const intro = document.getElementById("intro");
const mainPage = document.getElementById("mainPage");

enterBtn.addEventListener("click", () => {

    intro.style.display = "none";
    mainPage.style.display = "block";

});

const search = document.getElementById("search");

search.addEventListener("keyup", () => {

    const value = search.value.toLowerCase();

    document.querySelectorAll(".card").forEach(card => {

        if(card.textContent.toLowerCase().includes(value))
            card.style.display = "flex";
        else
            card.style.display = "none";

    });

});