class Calendar {
    constructor() {
        this.date = new Date();
        this.currentMonth = this.date.getMonth();
        this.currentYear = this.date.getFullYear();
        this.selectedDate = null;

        this.monthDisplay = document.getElementById('monthDisplay');
        this.calendarBody = document.getElementById('calendarBody');
        this.prevMonthBtn = document.getElementById('prevMonth');
        this.nextMonthBtn = document.getElementById('nextMonth');

        this.initializeCalendar();
    }

    initializeCalendar() {
        this.prevMonthBtn.addEventListener('click', () => this.changeMonth(-1));
        this.nextMonthBtn.addEventListener('click', () => this.changeMonth(1));
        this.renderCalendar();
    }

    renderCalendar() {
        
        const firstDay = new Date(this.currentYear, this.currentMonth, 1);
        const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
        const startingDay = firstDay.getDay();
        const monthLength = lastDay.getDate();

        // Update month display
        const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
            'July', 'August', 'September', 'October', 'November', 'December'];
        this.monthDisplay.textContent = `${monthNames[this.currentMonth]} ${this.currentYear}`;

        // Clear calendar body
        this.calendarBody.innerHTML = '';

        let date = 1;
        let html = '';

        // Create calendar rows
        for (let i = 0; i < 6; i++) {
            html += '<tr>';

            // Create calendar cells
            for (let j = 0; j < 7; j++) {
                if (i === 0 && j < startingDay) {
                    // Add days from previous month
                    const prevMonthLastDay = new Date(this.currentYear, this.currentMonth, 0).getDate();
                    const day = prevMonthLastDay - (startingDay - j - 1);
                    html += `<td class="other-month">${day}</td>`;
                } else if (date > monthLength) {
                    // Add days from next month
                    html += `<td class="other-month">${date - monthLength}</td>`;
                    date++;
                } else {
                    // Add days from current month
                    const currentDate = new Date();
                    const isToday = date === currentDate.getDate() &&
                        this.currentMonth === currentDate.getMonth() &&
                        this.currentYear === currentDate.getFullYear();
                    const isSelected = this.selectedDate &&
                        date === this.selectedDate.getDate() &&
                        this.currentMonth === this.selectedDate.getMonth() &&
                        this.currentYear === this.selectedDate.getFullYear();

                    const cellDate = new Date(this.currentYear, this.currentMonth, date);
                    const today = new Date();
                    const thirtyDaysFromNow = new Date();
                    thirtyDaysFromNow.setDate(today.getDate() + 30);

                    // Only make dates clickable if they're within the next 30 days
                    if (cellDate >= today && cellDate <= thirtyDaysFromNow) {
                        html += `<td class="${isToday ? 'today' : ''} ${isSelected ? 'selected' : ''}" 
                            data-date="${date}" onclick="calendar.selectDate(${date})">${date}</td>`;
                    } else {
                        html += `<td class="other-month">${date}</td>`;
                    }
                    date++;
                }
            }

            html += '</tr>';

            // Stop if we've reached the end of the month
            if (date > monthLength) {
                break;
            }
        }

        this.calendarBody.innerHTML = html;
    }

    changeMonth(delta) {
        this.currentMonth += delta;

        if (this.currentMonth > 11) {
            this.currentMonth = 0;
            this.currentYear++;
        } else if (this.currentMonth < 0) {
            this.currentMonth = 11;
            this.currentYear--;
        }

        this.renderCalendar();
    }

    selectDate(day) {
        this.selectedDate = new Date(this.currentYear, this.currentMonth, day);
        this.renderCalendar();
        
        // Navigate to catalog page with selected date
        const selectedDateStr = this.selectedDate.toISOString().split('T')[0];
        // Use relative path from current location
        window.location.href = `${window.location.pathname.includes('index.html') ? '' : '/'}catalog.html?date=${selectedDateStr}`;
    }
}

// Initialize calendar when the DOM is loaded
let calendar; // Make it globally accessible
document.addEventListener('DOMContentLoaded', () => {
    calendar = new Calendar();
});