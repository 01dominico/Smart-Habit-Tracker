//Prograssion bar
console.log("Daily Progress JS loaded");
console.log(document.getElementById("progressBar"));
console.log(document.getElementById("progressText"));

let habits = JSON.parse(localStorage.getItem("habits")) || [];

function getTodayDayIndex() {
    //Monday = 0 ... Sunday = 6
    return (new Date().getDay() + 6) % 7;
}

function getCurrentHour() {
    return new Date().getHours();
}

function updateProgress() {

    const today = getTodayDayIndex();
    const currentHour = getCurrentHour();

    const completedDiv = document.getElementById("completedList");
    const uncompletedDiv = document.getElementById("uncompletedList");

    const progressBar = document.getElementById("progressBar");
    const progressText = document.getElementById("progressText");

    completedDiv.innerHTML = "";
    uncompletedDiv.innerHTML = "";

    let totalHours = 0;
    let completedHours = 0;

    habits.forEach(habit => {

        if (habit.day !== today) return;

        const duration = habit.end - habit.start + 1;
        totalHours += duration;

        //Create item
        const item = document.createElement("div");
        item.classList.add("TaskItem");
        item.textContent = `${habit.name} (${habit.start}:00 - ${habit.end}:00)`;

        //Check completion
        if (habit.end < currentHour) {

            completedHours += duration;
            completedDiv.appendChild(item);

        } else {

            uncompletedDiv.appendChild(item);
        }
    });

    //Avoid divide by 0
    let percent = 0;
    if (totalHours > 0) {
        percent = (completedHours / totalHours) * 100;
    }

    // update UI
    progressBar.style.width = percent + "%";
    progressText.textContent =
        `Today's Progress: ${Math.round(percent)}% (${completedHours}/${totalHours} hours)`;
}

//Initial run
updateProgress();

//live update every minute
setInterval(updateProgress, 60000);