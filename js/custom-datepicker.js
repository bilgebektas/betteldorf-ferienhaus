// Custom Date Picker for Language Control
class CustomDatePicker {
    constructor(inputElement, language = 'en') {
        this.input = inputElement;
        this.language = language;
        this.isOpen = false;
        this.selectedDate = null;
        
        this.monthNames = {
            en: ['January', 'February', 'March', 'April', 'May', 'June',
                 'July', 'August', 'September', 'October', 'November', 'December'],
            de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni',
                 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember']
        };
        
        this.dayNames = {
            en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
            de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa']
        };
        
        this.init();
    }
    
    init() {
        // Create wrapper
        this.wrapper = document.createElement('div');
        this.wrapper.className = 'custom-datepicker-wrapper';
        this.wrapper.style.position = 'relative';
        
        // Replace original input
        this.input.parentNode.insertBefore(this.wrapper, this.input);
        this.wrapper.appendChild(this.input);
        
        // Hide original input and create display input
        this.input.style.display = 'none';
        
        this.displayInput = document.createElement('input');
        this.displayInput.type = 'text';
        this.displayInput.className = this.input.className;
        this.displayInput.placeholder = this.language === 'de' ? 'TT.MM.JJJJ' : 'MM/DD/YYYY';
        this.displayInput.readOnly = true;
        this.displayInput.required = this.input.required;
        
        this.wrapper.appendChild(this.displayInput);
        
        // Create calendar icon
        this.calendarIcon = document.createElement('span');
        this.calendarIcon.innerHTML = '📅';
        this.calendarIcon.style.cssText = 'position: absolute; right: 10px; top: 50%; transform: translateY(-50%); cursor: pointer; user-select: none;';
        this.wrapper.appendChild(this.calendarIcon);
        
        // Create calendar popup
        this.createCalendar();
        
        // Event listeners
        this.displayInput.addEventListener('click', () => this.toggle());
        this.calendarIcon.addEventListener('click', () => this.toggle());
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
    }
    
    createCalendar() {
        this.calendar = document.createElement('div');
        this.calendar.className = 'custom-calendar';
        this.calendar.style.cssText = `
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            background: white;
            border: 1px solid #ccc;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: none;
            z-index: 1000;
            padding: 10px;
        `;
        
        this.wrapper.appendChild(this.calendar);
        this.renderCalendar();
    }
    
    renderCalendar() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        
        this.calendar.innerHTML = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px;">
                <button type="button" id="prev-month" style="background: none; border: none; cursor: pointer; font-size: 18px;">‹</button>
                <span style="font-weight: bold;">${this.monthNames[this.language][month]} ${year}</span>
                <button type="button" id="next-month" style="background: none; border: none; cursor: pointer; font-size: 18px;">›</button>
            </div>
            <div style="display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; text-align: center;">
                ${this.dayNames[this.language].map(day => `<div style="font-weight: bold; padding: 5px;">${day}</div>`).join('')}
                ${this.generateDays(year, month)}
            </div>
        `;
        
        // Add event listeners for navigation
        this.calendar.querySelector('#prev-month').addEventListener('click', () => this.previousMonth());
        this.calendar.querySelector('#next-month').addEventListener('click', () => this.nextMonth());
    }
    
    generateDays(year, month) {
        const firstDay = new Date(year, month, 1).getDay();
        const daysInMonth = new Date(year, month + 1, 0).getDate();
        const today = new Date();
        
        let days = '';
        
        // Empty cells for days before month starts
        for (let i = 0; i < firstDay; i++) {
            days += '<div></div>';
        }
        
        // Days of the month
        for (let day = 1; day <= daysInMonth; day++) {
            const dateObj = new Date(year, month, day);
            const isPast = dateObj < today.setHours(0, 0, 0, 0);
            const isToday = dateObj.toDateString() === new Date().toDateString();
            
            days += `<div 
                class="calendar-day" 
                data-date="${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}"
                style="
                    padding: 8px 4px; 
                    cursor: ${isPast ? 'not-allowed' : 'pointer'}; 
                    background: ${isToday ? '#e3f2fd' : 'transparent'};
                    color: ${isPast ? '#ccc' : '#333'};
                    border-radius: 4px;
                "
                ${isPast ? '' : 'onclick="this.closest(\'.custom-datepicker-wrapper\').datePicker.selectDate(this.dataset.date)"'}
            >${day}</div>`;
        }
        
        return days;
    }
    
    selectDate(dateString) {
        this.selectedDate = dateString;
        this.input.value = dateString;
        
        // Format for display
        const date = new Date(dateString);
        if (this.language === 'de') {
            this.displayInput.value = `${String(date.getDate()).padStart(2, '0')}.${String(date.getMonth() + 1).padStart(2, '0')}.${date.getFullYear()}`;
        } else {
            this.displayInput.value = `${String(date.getMonth() + 1).padStart(2, '0')}/${String(date.getDate()).padStart(2, '0')}/${date.getFullYear()}`;
        }
        
        this.close();
        
        // Trigger change event
        this.input.dispatchEvent(new Event('change', { bubbles: true }));
    }
    
    toggle() {
        if (this.isOpen) {
            this.close();
        } else {
            this.open();
        }
    }
    
    open() {
        this.calendar.style.display = 'block';
        this.isOpen = true;
    }
    
    close() {
        this.calendar.style.display = 'none';
        this.isOpen = false;
    }
    
    handleOutsideClick(e) {
        if (!this.wrapper.contains(e.target)) {
            this.close();
        }
    }
    
    updateLanguage(language) {
        this.language = language;
        this.displayInput.placeholder = language === 'de' ? 'TT.MM.JJJJ' : 'MM/DD/YYYY';
        if (this.selectedDate) {
            this.selectDate(this.selectedDate);
        }
        this.renderCalendar();
    }
    
    previousMonth() {
        // Implementation for previous month navigation
        this.renderCalendar();
    }
    
    nextMonth() {
        // Implementation for next month navigation  
        this.renderCalendar();
    }
}

// Global function to initialize custom date pickers
window.initCustomDatePickers = function(language = 'en') {
    document.querySelectorAll('input[type="date"]').forEach(input => {
        if (!input.datePicker) {
            const picker = new CustomDatePicker(input, language);
            input.datePicker = picker;
            input.closest('.custom-datepicker-wrapper').datePicker = picker;
        }
    });
};

// Global function to update all date picker languages
window.updateCustomDatePickerLanguage = function(language) {
    document.querySelectorAll('input[type="date"]').forEach(input => {
        if (input.datePicker) {
            input.datePicker.updateLanguage(language);
        }
    });
};
