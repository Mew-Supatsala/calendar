document.addEventListener('DOMContentLoaded', function () {
    const calendar = document.querySelector('.calendar');
    const month_names = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

    const monthList = calendar.querySelector('.month-list');
    const monthPicker = calendar.querySelector('#month-picker');
    const prevYearButton = calendar.querySelector('#prev-year');
    const nextYearButton = calendar.querySelector('#next-year');
    const darkModeToggle = document.querySelector('.dark-mode-switch');

    let selectedDate = null;
    const currentDate = new Date();
    let curr_month = currentDate.getMonth();
    let curr_year = currentDate.getFullYear();

    const isLeapYear = (year) => {
        return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
    };

    const getFebDays = (year) => {
        return isLeapYear(year) ? 29 : 28;
    };

    const generateCalendar = (month, year) => {
        const calendar_days = calendar.querySelector('.calendar-days');
        const calendar_header_year = calendar.querySelector('#year');
        const days_of_month = [
            31, getFebDays(year), 31, 30, 31, 30, 31, 31, 30, 31, 30, 31
        ];

        calendar_days.innerHTML = '';

        const currDate = new Date();
        if (!month) month = currDate.getMonth();
        if (!year) year = currDate.getFullYear();

        const curr_month = `${month_names[month]}`;
        monthPicker.innerHTML = curr_month;
        calendar_header_year.innerHTML = year;

        const first_day = new Date(year, month, 1);

        for (let i = 0; i <= days_of_month[month] + first_day.getDay() - 1; i++) {
            const day = document.createElement('div');
            if (i >= first_day.getDay()) {
                day.classList.add('calendar-day-hover');
                day.innerHTML = i - first_day.getDay() + 1;
                day.innerHTML += `<span></span><span></span><span></span><span></span>`;

                if (
                    i - first_day.getDay() + 1 === currDate.getDate() &&
                    year === currDate.getFullYear() &&
                    month === currDate.getMonth()
                ) {
                    day.classList.add('curr-date');
                }
            }
            calendar_days.appendChild(day);
        }

        // Event listener for showing the to-do popup when a day is clicked
        calendar_days.querySelectorAll('.calendar-day-hover').forEach(day => {
            day.addEventListener('click', () => openTodoPopup(day.textContent));
        });
    };

    month_names.forEach((month, index) => {
        const monthDiv = document.createElement('div');
        monthDiv.innerHTML = `<div data-month="${index}">${month}</div>`;
        monthDiv.querySelector('div').addEventListener('click', () => {
            monthList.classList.remove('show');
            curr_month = index;
            generateCalendar(curr_month, curr_year);
        });
        monthList.appendChild(monthDiv);
    });

    monthPicker.addEventListener('click', () => {
        monthList.classList.add('show');
    });

    generateCalendar(curr_month, curr_year);

    prevYearButton.addEventListener('click', () => {
        --curr_year;
        generateCalendar(curr_month, curr_year);
    });

    nextYearButton.addEventListener('click', () => {
        ++curr_year;
        generateCalendar(curr_month, curr_year);
    });

    darkModeToggle.addEventListener('click', () => {
        document.querySelector('body').classList.toggle('light');
        document.querySelector('body').classList.toggle('dark');
    });

});




const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");
function addTask(){
    if(inputBox.value === ''){
        alert("You must write something!");
    }
    else{
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.innerHTML = "\u00d7";
        li.appendChild(span);
    }

    inputBox.value = "";
    saveData();
}

listContainer.addEventListener("click", function(e){
      if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
      }
      else if(e.target.tagName === "SPAN"){
         e.target.parentElement.remove();
         saveData();
      }

}, false); 

function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}

showTask()