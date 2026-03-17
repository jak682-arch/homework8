document.addEventListener("DOMContentLoaded", function() {

console.log("Hello World!");

const name = "Josh Katzman";
let hasDownloadedResume = false;
let downloadCount = 0;

const resumeButton = document.getElementById("resumeBtn");
const downloadDisplay = document.getElementById("downloadCount");

resumeButton.addEventListener("click", function() {

    downloadCount++;
    downloadDisplay.textContent = downloadCount;

    if (!hasDownloadedResume) {
        hasDownloadedResume = true;

        setTimeout(function() {
            alert("Your resume is downloaded successfully!");
        }, 2000);
    }

});

function showGreeting(name) {
    return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

function getTimeGreeting() {

    const hour = new Date().getHours();

    if (hour < 12) {
        return "Good Morning";
    } 
    else if (hour < 18) {
        return "Good Afternoon";
    } 
    else {
        return "Good Evening";
    }

}

const greetingElement = document.getElementById("greeting");
greetingElement.textContent =
getTimeGreeting() + "! " + showGreeting(name);





const skillInput = document.getElementById("skillInput");
const addSkillBtn = document.getElementById("addSkillBtn");
const skillsList = document.getElementById("skillsList");

addSkillBtn.addEventListener("click", function() {

    const skill = skillInput.value;

    if (skill !== "") {

        const col = document.createElement("div");
        col.className = "col-md-4 col-lg-3 mb-4";

        const card = document.createElement("div");
        card.className = "card text-center shadow-sm h-100";

        const body = document.createElement("div");
        body.className = "card-body";
        body.textContent = skill;

        card.appendChild(body);
        col.appendChild(card);
        skillsList.appendChild(col);

        skillInput.value = "";
    }

});





const projectTitles = [
"Calculator App",
"GPA Calculator",
"JavaScript To-Do List",
"Portfolio Enhancement Project"
];

const projectDescriptions = [
"JavaScript-based calculator application.",
"Tool to calculate GPA using JavaScript.",
"Interactive task management app built with JavaScript.",
"Ongoing project to improve portfolio functionality."
];

const projectDeadlines = [
"2025-04-01",
"2025-03-01",
"2025-05-10",
"2026-05-01"
];

const projectsList = document.getElementById("projectsList");

for (let i = 0; i < projectTitles.length; i++) {

    const today = new Date();
    const deadline = new Date(projectDeadlines[i]);

    let status = "";

    if (deadline > today) {
        status = "Ongoing";
    } 
    else {
        status = "Completed";
    }

    const col = document.createElement("div");
    col.className = "col-md-6 col-lg-4 mb-4";

    const card = document.createElement("div");
    card.className = "card h-100 shadow-sm";

    const body = document.createElement("div");
    body.className = "card-body";

    const title = document.createElement("h5");
    title.className = "card-title";
    title.textContent = projectTitles[i];

    const desc = document.createElement("p");
    desc.className = "card-text";
    desc.textContent = projectDescriptions[i];

    const deadlineText = document.createElement("p");
    deadlineText.textContent =
    "Deadline: " + projectDeadlines[i] + " | Status: " + status;

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(deadlineText);

    card.appendChild(body);
    col.appendChild(card);
    projectsList.appendChild(col);

}





const educationData = [
["Thunderbird High School", "High School Diploma", "2021 - 2025"],
["Northern Arizona University", "Computer Science", "2025 - Present"]
];

const educationTableDiv = document.getElementById("educationTable");

const eduTable = document.createElement("table");
eduTable.className = "table table-striped";

const eduHeader =
"<thead><tr><th>School</th><th>Degree</th><th>Years</th></tr></thead>";

eduTable.innerHTML = eduHeader;

const eduBody = document.createElement("tbody");

for (let i = 0; i < educationData.length; i++) {

    const row = document.createElement("tr");

    for (let j = 0; j < educationData[i].length; j++) {

        const cell = document.createElement("td");
        cell.textContent = educationData[i][j];
        row.appendChild(cell);

    }

    eduBody.appendChild(row);

}

eduTable.appendChild(eduBody);
educationTableDiv.appendChild(eduTable);





const experienceData = [
["Junior Developer Intern", "CodeCamp", "June 2024 - August 2024"]
];

const experienceDiv = document.getElementById("experienceTable");

const expTable = document.createElement("table");
expTable.className = "table table-striped";

const expHeader =
"<thead><tr><th>Role</th><th>Company</th><th>Duration</th></tr></thead>";

expTable.innerHTML = expHeader;

const expBody = document.createElement("tbody");

for (let i = 0; i < experienceData.length; i++) {

    const row = document.createElement("tr");

    for (let j = 0; j < experienceData[i].length; j++) {

        const cell = document.createElement("td");
        cell.textContent = experienceData[i][j];
        row.appendChild(cell);

    }

    expBody.appendChild(row);

}

expTable.appendChild(expBody);
experienceDiv.appendChild(expTable);

});