// Navbar links
var links = document.querySelectorAll(".Nav-Bar a");
var sections = ["#Introduction, .Introduction", "#Research-Data, .Research", "#Gallery, .Gallery", "footer"];

for (var i = 0; i < links.length; i++) {
    links[i].href = "#";
    links[i].number = i;

    links[i].onclick = function () {
        var section = document.querySelector(sections[this.number]);
        section.scrollIntoView({ behavior: "smooth" });
        return false;
    };
}

// Gallery pictures: click to enlarge, click again to shrink
var pictures = document.querySelectorAll("#Gallery img, .Gallery img");

for (var j = 0; j < pictures.length; j++) {
    pictures[j].onclick = function () {
        if (this.style.width == "300px") {
            this.style.width = "150px";
            this.style.height = "150px";
        } else {
            this.style.width = "300px";
            this.style.height = "300px";
        }
    };
}