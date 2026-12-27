var gallery = document.querySelector("#Gallery");
var images = document.querySelectorAll("#Gallery img");

var planetName = document.createElement("h2");
planetName.textContent = "Pick a planet";
gallery.appendChild(planetName);

for (var i = 0; i < images.length; i++) {
    images[i].style.cursor = "pointer";

    images[i].onmouseover = function () {
        planetName.textContent = this.alt;
    };

    images[i].onclick = function () {
        window.location.href = this.alt + ".html";
    };
}

// Random space fact
var facts = [
    "Venus is the hottest planet.",
    "A year on Mercury is about 88 Earth days.",
    "Jupiter is the largest planet.",
    "Mars has two moons.",
    "Uranus spins on its side."
];

var button = document.createElement("button");
button.textContent = "Show a space fact";
gallery.appendChild(button);

var factText = document.createElement("p");
gallery.appendChild(factText);

button.onclick = function () {
    var number = Math.floor(Math.random() * facts.length);
    factText.textContent = facts[number];
};