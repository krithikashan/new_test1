// Get all links

let links = document.querySelectorAll("a");

// Add click event to every link

for (let i = 0; i < links.length; i++) {

    links[i].addEventListener("click", function () {

        console.log("Link clicked");

    });

}