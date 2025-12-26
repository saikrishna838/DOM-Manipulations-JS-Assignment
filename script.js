let interestsContainer = document.getElementById("interestsContainer");


let heading = document.createElement("h1");
heading.textContent = "Choose your interests";
interestsContainer.appendChild(heading);



let input = document.createElement("input");
input.type = "checkbox";
input.id = "myCheckbox";
interestsContainer.appendChild(input);

let label = document.createElement("label");
label.htmlFor = "myCheckbox";
label.textContent = "Music";
interestsContainer.appendChild(label);

let breakEL = document.createElement("br");
interestsContainer.appendChild(breakEL);

let inputEl = document.createElement("input");
inputEl.type = "checkbox";
inputEl.id = "myBox";
interestsContainer.appendChild(inputEl);

let labelEl = document.createElement("label");
labelEl.setAttribute("for", "myBox");
labelEl.textContent = "Dance";
interestsContainer.appendChild(labelEl);