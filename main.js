const searchInput = document.querySelector("#search-input");

searchInput.addEventListener("keydown", function(event) {
    if (event.code === "Enter") {
        event.preventDefault();
        search();
    }
});

function search() {
    const input = searchInput.value.trim();
    if (input === "") return;

    const url = "https://www.google.com/search?q=" + encodeURIComponent(input);
    window.location.href = url;
}

