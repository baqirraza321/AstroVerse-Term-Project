var footer = document.querySelector("footer");

// Today's date
var message = document.createElement("p");
message.textContent = "Today is " + new Date().toDateString();
footer.appendChild(message);

// Greeting based on the time
var hour = new Date().getHours();
var greeting = document.createElement("p");

if (hour < 12) {
    greeting.textContent = "Good morning, space explorer!";
} else if (hour < 18) {
    greeting.textContent = "Good afternoon, space explorer!";
} else {
    greeting.textContent = "Good evening, space explorer!";
}
footer.appendChild(greeting);

// Back to top button
var topButton = document.createElement("button");
topButton.textContent = "↑ Top";
topButton.style.position = "fixed";
topButton.style.bottom = "20px";
topButton.style.right = "20px";
topButton.style.padding = "10px";
topButton.style.cursor = "pointer";

topButton.onclick = function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
};
document.body.appendChild(topButton);