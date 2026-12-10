
window.onload = function() {
    alert("Welcome to Discover Thanlyin! Explore my hometown.");
};

function exploreThanlyin() {
    let interest = prompt(
        "What would you like to discover? Type History, Culture, or Food."
    );

    if (!interest) {
        return;
    }

    interest = interest.toLowerCase().trim();

    if (interest === "history") {
        alert("Discover the historical landmarks of Thanlyin!");
    } else if (interest === "culture") {
        alert("Explore the traditions and culture of Thanlyin!");
    } else if (interest === "food") {
        alert("Discover traditional Myanmar food!");
    } else {
        alert("Please choose History, Culture, or Food.");
    }
}
