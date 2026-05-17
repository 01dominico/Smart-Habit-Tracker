//Schedule Table
const table = document.getElementById("ScheduleTable");

const dayClasses = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

for (let hour = 0; hour < 24; hour++) {

    const row = document.createElement("tr");

    //Time Column
    const timeCell = document.createElement("td");
    timeCell.textContent = `${hour.toString().padStart(2, "0")}:00`;
    timeCell.classList.add("TimeColumn");

    row.appendChild(timeCell);

    //Day Columns
    for (let d = 0; d < 7; d++) {

        const cell = document.createElement("td");

        //base light color per day
        cell.classList.add(dayClasses[d]);

        // store coordinates for later habit placement
        cell.dataset.hour = hour;
        cell.dataset.day = d;

        row.appendChild(cell);
    }

    table.appendChild(row);
}

//Add Habit Button//
let habits = JSON.parse(localStorage.getItem("habits")) || [];

document.getElementById("AddHabitBtn").addEventListener("click", function () {

    document.getElementById("HabitModal").classList.remove("hidden");

    showStep(1);
});

function showStep(step) {

    document.querySelectorAll(".Step").forEach(s => {
        s.classList.add("hidden");
    });

    document.getElementById("step" + step).classList.remove("hidden");
}

//First step
document.getElementById("next1").addEventListener("click", function () {
    showStep(2);
});

document.getElementById("back1").addEventListener("click", function () {
    showStep(1);
});

//Second step
document.getElementById("next2").addEventListener("click", function () {
    showStep(3);
});

document.getElementById("back2").addEventListener("click", function () {
    showStep(2);
});

//Final step
document.getElementById("finish").addEventListener("click", function () {

    const day = parseInt(document.getElementById("Day").value);
    const start = parseInt(document.getElementById("Start").value);
    const end = parseInt(document.getElementById("End").value);
    const name = document.getElementById("Name").value;

    if (name === "" || start > end) {
        alert("Invalid input");
        return;
    }

    //Check for Overlay
    const conflict = habits.some(habit => {

        if (habit.day !== day) return false;

        return (start <= habit.end && end >= habit.start);
    });

    if (conflict) {
        alert("Time already booked!");
        return;
    }

    //Add habit
    const habit = {
        id: Date.now(),
        day,
        start,
        end,
        name
    };

    habits.push(habit);

    localStorage.setItem("habits", JSON.stringify(habits));

    renderHabits();

    document.getElementById("HabitModal").classList.add("hidden");
});


//Save to local storage
function saveHabits() {
    localStorage.setItem("habits", JSON.stringify(habits));
}

//Render table
function renderHabits() {

    const rows = document.querySelectorAll("#ScheduleTable tr");

    for (let i = 1; i < rows.length; i++) {

        for (let j = 1; j < rows[i].children.length; j++) {

            const cell = rows[i].children[j];

            //Clear only habit content
            cell.textContent = "";

            //Remove only filled state
            cell.classList.remove(
                "filled",
                "mon-filled",
                "tue-filled",
                "wed-filled",
                "thu-filled",
                "fri-filled",
                "sat-filled",
                "sun-filled"
            );
        }
    }

    //Change existing cells
    habits.forEach(habit => {

        for (let hour = habit.start; hour <= habit.end; hour++) {

            const row = rows[hour + 1];
            const cell = row.children[habit.day + 1];

            cell.textContent = habit.name;

            //Add style
            const dayNames = ["mon","tue","wed","thu","fri","sat","sun"];
            cell.classList.add(dayNames[habit.day] + "-filled");
        }
    });
}

//

renderHabits();

//Delete Habit Button//
document.getElementById("DeleteHabitBtn").addEventListener("click", function () {

    document.getElementById("DeleteModal").classList.remove("hidden");
});

document.getElementById("cancelDelete").addEventListener("click", function () {

    document.getElementById("DeleteModal").classList.add("hidden");
});

document.getElementById("confirmDelete").addEventListener("click", function () {

    const day = parseInt(document.getElementById("DeleteDay").value);
    const start = parseInt(document.getElementById("DeleteStart").value);
    const end = parseInt(document.getElementById("DeleteEnd").value);

    const dayNames = ["mon","tue","wed","thu","fri","sat","sun"];

    if (start > end) {
        alert("Invalid time range");
        return;
    }

    let found = false;

    //Clear written habits
    for (let hour = start; hour <= end; hour++) {

        const row = document.querySelectorAll("#ScheduleTable tr")[hour + 1];
        const cell = row.children[day + 1];

        if (cell.textContent !== "") {
            found = true;
            break;
        }
    }

    if (!found) {
        alert("No habit found!");
        return;
    }

    //Clear selected cells
    for (let hour = start; hour <= end; hour++) {

        const row = document.querySelectorAll("#ScheduleTable tr")[hour + 1];
        const cell = row.children[day + 1];

        cell.textContent = "";
        cell.className = dayNames[day];
    }

    //Remove habit
    habits = habits.filter(habit => {

        return !(
            habit.day === day &&
            habit.start <= end &&
            habit.end >= start
        );
    });

    localStorage.setItem("habits", JSON.stringify(habits));

    //Re render table
    renderHabits();

    //Close modal
    document.getElementById("DeleteModal").classList.add("hidden");
});