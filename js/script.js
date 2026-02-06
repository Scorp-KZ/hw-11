// Домашнее задание №11

const figureContainer = document.querySelector("#figure-container");
const circleBtn = document.querySelector("#circle-btn");
const squareBtn = document.querySelector("#square-btn");
const clearBtn = document.querySelector("#clear-btn");
const colorButtonsContainer = document.querySelector("#color-buttons");
const status = document.querySelector("#status");



const colors = [
    { title: "красный", hex: "#F28B82" },
    { title: "желтый", hex: "#FFF475" },
    { title: "зеленый", hex: "#81C995" },
    { title: "синий", hex: "#AECBFA" } 
];


let currentFigure = null;
let currentFigureName = "";
let currentColor = "";

function updateStatus() {
    if (!currentFigure) {
        status.textContent = "Фигура не выбрана";
    } else if (currentFigure && !currentColor) {
        status.textContent = "Выбран " + currentFigureName + ", но не выбран цвет";
    } else {
        status.textContent = currentColor + " " + currentFigureName;
    }
}

function createFigure(type) {
    figureContainer.innerHTML = "";
    const figure = document.createElement("div");
    figure.classList.add("figure");
    figure.classList.add(type);
    figure.style.backgroundColor = "#d8dfeb";
    figureContainer.appendChild(figure);
    currentFigure = figure;
    if (type === "circle") {
        currentFigureName = "круг";
    } else if (type === "square") {
        currentFigureName = "квадрат";
    } else {
        currentFigureName = "фигура";
    }

    currentColor = "";
    updateStatus();
}


circleBtn.addEventListener("click", () => createFigure("circle"));
squareBtn.addEventListener("click", () => createFigure("square"));


for (let i = 0; i < colors.length; i++) {
    const color = colors[i];
    const btn = document.createElement("button");
    btn.textContent = color.title;
    btn.style.backgroundColor = color.hex;

    btn.addEventListener("click", function () {
        if (currentFigure) {
            currentFigure.style.backgroundColor = color.hex;
            currentColor = color.title;
            updateStatus();
        } else {
            alert("Пожалуйста, сначала выберите фигуру!");
        }
    });

    colorButtonsContainer.appendChild(btn);
}


clearBtn.addEventListener("click", () => {
    figureContainer.innerHTML = "";
    currentFigure = null;
    currentFigureName = "";
    currentColor = "";
    updateStatus();
});


updateStatus();
