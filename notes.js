//Daily notes/diary
function getTodayKey() {
    const now = new Date();
    return `${now.getFullYear()}-${now.getMonth() + 1}-${now.getDate()}`;
}

//Load today's note
function loadNote() {

    const key = getTodayKey();
    const saved = localStorage.getItem("note_" + key);

    if (saved) {
        document.getElementById("noteInput").value = saved;
    }
}

//Save note
document.getElementById("saveNoteBtn").addEventListener("click", function () {

    const key = getTodayKey();
    const text = document.getElementById("noteInput").value;

    localStorage.setItem("note_" + key, text);

    document.getElementById("statusText").textContent = "Saved";
});

//Reset/delete at midnight
function checkDayChange() {

    const currentKey = getTodayKey();
    const lastKey = localStorage.getItem("lastNoteKey");

    if (lastKey !== currentKey) {

        document.getElementById("noteInput").value = "";

        localStorage.setItem("lastNoteKey", currentKey);
    }
}

loadNote();
checkDayChange();

//Check time
setInterval(checkDayChange, 60000);