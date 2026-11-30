// =============================================================
// 2.05 Secret Santa Generator: organizer page
// Paste your /exec web address below. Write the rest yourselves.
// =============================================================

const API = "https://script.google.com/macros/s/AKfycbypv3gKi1fSHmqn4ojPp5h-cRQ5GLq9dmwEsjji8SH-AQjQZfIF8yywnB50IiLJcUVYvg/exec";

let names = [];

// 1. Collect the names
//    No blanks. No duplicates.

const nameInput = document.getElementById("name-input");
const addButton = document.getElementById("add-button");
const nameList = document.getElementById("name-list");

addButton.addEventListener("click", function() {
    let name = nameInput.value.trim();

    if (name === "") {
        alert("Please enter a name!");
        return;
    }

    if (names.includes(name)) {
        alert("That name has already been added!");
        return;
    }

    names.push(name);

    let li = document.createElement("li");
    li.textContent = name;
    nameList.appendChild(li);

    nameInput.value = "";
});

// 2. Generate (form submit)
//    Stop the page from reloading.
//    Need at least 3 names and all 4 rules.
//    Give each person a match: nobody gets themselves,
//    everyone gives once and receives once.
//    (The shuffle code in the assignment can help.)

function generatedMatches() {
    let shuffled = [...names];

    for (let i = shuffled.length - 1; i>0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
    }
}

// 3. Send to the sheet with fetch() POST
//    { "pairs": [ { "giver": "Ana", "receiver": "Ben" } ],
//      "rules": { "budget": "...", "date": "...", "time": "...", "location": "..." } }

// 4. Check the reply: { "result": "success" }
//    Success: show every match + date, time, location, neat and styled,
//    in the popup (#matches) OR on a separate results page.
//    Error: show a message.

// 5. Print button: print the matches.
