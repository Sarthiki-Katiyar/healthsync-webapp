// Save Period Date
function savePeriod() {
    let date = document.getElementById("periodDate").value;
    localStorage.setItem("periodDate", date);
    document.getElementById("periodOutput").innerText =
        "Last saved period date: " + date;
}

// Save Symptoms
function saveSymptom() {
    let symptom = document.getElementById("symptomText").value;
    localStorage.setItem("symptomLog", symptom);
    document.getElementById("symptomOutput").innerText =
        "Saved Symptoms: " + symptom;
}

// Save Reminder Time
function saveReminder() {
    let time = document.getElementById("reminderTime").value;
    localStorage.setItem("reminderTime", time);
    document.getElementById("reminderOutput").innerText =
        "Daily reminder set for: " + time;
}

// Load saved data when page opens
window.onload = () => {
    if (localStorage.getItem("periodDate"))
        document.getElementById("periodOutput").innerText =
            "Last saved period date: " + localStorage.getItem("periodDate");

    if (localStorage.getItem("symptomLog"))
        document.getElementById("symptomOutput").innerText =
            "Saved Symptoms: " + localStorage.getItem("symptomLog");

    if (localStorage.getItem("reminderTime"))
        document.getElementById("reminderOutput").innerText =
            "Daily reminder set for: " + localStorage.getItem("reminderTime");
};
