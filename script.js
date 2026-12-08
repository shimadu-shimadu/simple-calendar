console.log("読み込み成功");

const today = new Date();
let year = today.getFullYear();
let month = today.getMonth();

let selectedDate = null;

const diaryData = 
    JSON.parse(localStorage.getItem("diaryData")) ?? {};;

function selectDay(day,i) {
    const selected = day.classList.contains("selected");

    document.querySelectorAll(".selected").forEach(cell => {
        cell.classList.remove("selected");
    });

    if (!selected) {
        day.classList.add("selected");
        selectedDate = new Date(year, month, i);
    } else {
        selectedDate = null;
    }

    document.getElementById("diary-date").textContent =
    selectedDate
        ? selectedDate.toLocaleDateString("ja-JP")
        : "日付を選択してください";

    console.log(selectedDate);

    loadDiary();
}

function  renderCalendar() {
    selectedDate = null;

    loadDiary();

    const firstDay = new Date(year, month, 1);
    const startDay = firstDay.getDay();
    const lastDate = new Date(year, month + 1, 0).getDate();

    document.body.style.backgroundImage =
    `url("images/${month + 1}.jpg")`;

    document.getElementById("month").textContent =
        `${year}年${month + 1}月`;

    const days = document.getElementById("days");
    days.textContent = "";

    const weekdays = ["日", "月", "火", "水", "木", "金", "土"];

    for (const weekday of weekdays) {
        const cell = document.createElement("div");
        cell.textContent = weekday;
        days.appendChild(cell);
    }

    for (let i = 0; i < startDay; i++) {
        const cell = document.createElement("div");
        days.appendChild(cell);
    }

    for (let i = 1; i <= lastDate; i++) {
        const day = document.createElement("div");

        day.classList.add("day");
        const number = document.createElement("div");
        number.textContent = i;
        const mark = document.createElement("div");
        mark.classList.add("mark");
        const key = new Date(year, month, i)
            .toLocaleDateString("ja-JP");
        if (diaryData[key]) {
            mark.textContent = "✓";
        }

        day.appendChild(number);
        day.appendChild(mark);

        if (year === today.getFullYear() &&
         month === today.getMonth() &&
        i === today.getDate()) {
        day.classList.add("today");
        }

        day.addEventListener("click", () => selectDay(day, i));

        days.appendChild(day);
    }

    document.getElementById("diary-date").textContent =
    "日付を選択してください";
}

renderCalendar();

document.getElementById("prev").addEventListener("click", function() {
    month--;

    if (month < 0) {
        month = 11;
        year--;
    }

    renderCalendar();
});

document.getElementById("next").addEventListener("click", function() {
    month++;

    if (month > 11) {
        month = 0;
        year++;
    }

    renderCalendar();
});

document.getElementById("save").addEventListener("click", saveDiary);

function saveDiary() {
    if (selectedDate === null) {
        alert("日付を選択してください");
        return;
    }

    const key = selectedDate.toLocaleDateString("ja-JP");
    const text = document.getElementById("diary-text").value;

    diaryData[key] = text;
    
    localStorage.setItem(
    "diaryData",
    JSON.stringify(diaryData)
    );

    document.querySelector(".selected .mark").textContent =
    text ? "✓" : "";

    console.log(diaryData);
}

function loadDiary() {
    const textbox = document.getElementById("diary-text");

    if (selectedDate === null) {
        textbox.value = "";
        return;
    }

    const key = selectedDate.toLocaleDateString("ja-JP");
    textbox.value = diaryData[key] ?? "";
}

if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js");
}

