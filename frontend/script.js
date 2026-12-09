
const API_URL = `http://${window.location.hostname}:81/api/skills`;

async function loadSkills() {
    try {
        const response = await fetch(API_URL);
        const skills = await response.json();

        document.getElementById("skills").innerHTML =
            skills.map(skill =>
                `<div class="skill">${skill.name}</div>`
            ).join("");
    } catch (error) {
        document.getElementById("skills").innerText =
            "Unable to load skills.";
    }
}

async function addSkill() {
    const name = document.getElementById("skillName").value;

    if (!name.trim()) return;

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ name })
    });

    document.getElementById("skillName").value = "";
    loadSkills();
}

loadSkills();
