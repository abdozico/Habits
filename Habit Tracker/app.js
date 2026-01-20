class HabitTracker {
    constructor() {
        this.habits = [];
        this.settings = { theme: 'light' };

        // Time Anchors
        this.today = new Date();
        this.today.setHours(0, 0, 0, 0);

        // Navigation State
        this.gridStartDate = new Date(this.today);

        // Mobile State
        this.mobileStartDate = new Date(this.today); // Mobile window start
        this.mobileSelectedDate = new Date(this.today);

        this.dom = {
            grid: document.getElementById('rollingGrid'),
            mobileSlider: document.getElementById('mobileDateSlider'),
            mobileList: document.getElementById('mobileHabitList'),
            mobileMonthDisplay: document.getElementById('mobileMonthDisplay'),

            // Mobile Nav
            mobilePrevBtn: document.getElementById('mobilePrevBtn'),
            mobileNextBtn: document.getElementById('mobileNextBtn'),
            mobilePrevMonthBtn: document.getElementById('mobilePrevMonthBtn'),
            mobileNextMonthBtn: document.getElementById('mobileNextMonthBtn'),

            analysisContent: document.getElementById('analysisContent'),
            dateDisplay: document.getElementById('dateDisplay'),
            themeToggle: document.getElementById('themeToggle'), // Kept for safety, though hidden
            addBtn: document.getElementById('addHabitBtn'),
            modal: document.getElementById('habitModal'),
            form: document.getElementById('habitForm'),
            modalTitle: document.getElementById('modalTitle'),
            deleteBtn: document.getElementById('deleteHabitBtn'),
            globalProgress: document.getElementById('globalProgressBar'),
            prevBtn: document.getElementById('gridPrevBtn'),
            nextBtn: document.getElementById('gridNextBtn'),
            prevMonthBtn: document.getElementById('gridPrevMonthBtn'),
            nextMonthBtn: document.getElementById('gridNextMonthBtn'),
            todayBtn: document.getElementById('gridTodayBtn')
        };

        this.init();
    }

    init() {
        this.loadData();
        this.checkExpiredHabits();
        this.setupEventListeners();
        this.updateNavLabel();
        this.render();
        this.applyTheme();
        this.updateMuteIcon();
    }

    updateNavLabel() {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        this.dom.dateDisplay.textContent = this.today.toLocaleDateString('en-US', options);
    }

    loadData() {
        const data = localStorage.getItem('habit-journal-v3');
        if (data) {
            const parsed = JSON.parse(data);
            this.habits = parsed.habits || [];
            this.settings = { ...this.settings, ...parsed.settings };
            this.history = parsed.history || { success: 0, failure: 0 };

            this.habits.forEach(h => {
                if (!h.duration) h.duration = { type: 'lifetime', value: 0 };
                if (!h.startDate) h.startDate = new Date().toISOString();
            });
        } else {
            this.history = { success: 0, failure: 0 };
        }
    }

    saveData() {
        localStorage.setItem('habit-journal-v3', JSON.stringify({
            habits: this.habits,
            settings: this.settings,
            history: this.history
        }));
    }

    isHabitActive(habit, date) {
        if (habit.duration.type === 'lifetime') return true;
        const start = new Date(habit.startDate); start.setHours(0, 0, 0, 0);
        const check = new Date(date); check.setHours(0, 0, 0, 0);

        const end = new Date(start);
        const val = parseInt(habit.duration.value);

        if (habit.duration.type === 'days') end.setDate(start.getDate() + val);
        else if (habit.duration.type === 'weeks') end.setDate(start.getDate() + (val * 7));
        else if (habit.duration.type === 'months') end.setMonth(start.getMonth() + val);

        return check >= start && check < end;
    }

    render() {
        this.renderRollingGrid();
        this.renderMobile();
        this.updateProgress();
        if (!document.getElementById('analysisView').classList.contains('hidden')) {
            this.renderAnalysis();
        }
    }

    // --- ROLLING GRID ---
    renderRollingGrid() {
        const grid = this.dom.grid;
        grid.innerHTML = '';

        const DAYS_TO_SHOW = 21;
        const days = [];
        for (let i = 0; i < DAYS_TO_SHOW; i++) {
            const d = new Date(this.gridStartDate);
            d.setDate(this.gridStartDate.getDate() + i);
            days.push(d);
        }

        grid.style.gridTemplateColumns = `var(--name-col-width) repeat(${DAYS_TO_SHOW}, var(--col-width))`;

        const corner = document.createElement('div'); card(corner, 'grid-cell grid-row-header');
        corner.style.background = 'var(--paper-bg)';
        grid.appendChild(corner);

        days.forEach(d => {
            const cell = document.createElement('div');
            cell.className = 'grid-cell day-header';
            cell.innerHTML = `
                <span class="day-name">${d.toLocaleDateString('en-US', { weekday: 'short' })}</span>
                <span class="day-num">${d.getDate()}</span>
            `;
            if (d.getTime() === this.today.getTime()) cell.style.borderBottom = '3px solid var(--ink) !important';
            grid.appendChild(cell);
        });

        this.habits.forEach(h => {
            const nameCell = document.createElement('div');
            nameCell.className = 'grid-cell grid-row-header';
            nameCell.onclick = () => this.editHabit(h.id);
            nameCell.innerHTML = `<div class="habit-name-box">${h.name}</div>`;
            grid.appendChild(nameCell);

            days.forEach(d => {
                const key = this.formatDateKey(d);
                const isActive = this.isHabitActive(h, d);
                const isFuture = d > this.today;

                const cell = document.createElement('div');
                cell.className = 'grid-cell habit-check-cell';
                if (isFuture) cell.classList.add('future-locked');

                if (isActive) {
                    const isDone = h.completed[key];
                    if (isDone) cell.classList.add('checked');
                    cell.innerHTML = `<div class="checkbox-ink">${isDone ? '✓' : ''}</div>`;

                    if (!isFuture) {
                        cell.onclick = () => this.toggleHabit(h.id, key);
                    }
                } else {
                    cell.style.background = 'repeating-linear-gradient(45deg, transparent, transparent 5px, rgba(0,0,0,0.05) 5px, rgba(0,0,0,0.05) 10px)';
                }
                grid.appendChild(cell);
            });
        });

        function card(el, cls) { el.className = cls; }

        this.updateGridLabel();
    }

    shiftGrid(offset) {
        this.gridStartDate.setDate(this.gridStartDate.getDate() + offset);
        this.renderRollingGrid();
    }

    shiftMonth(offset) {
        this.gridStartDate.setMonth(this.gridStartDate.getMonth() + offset);
        this.renderRollingGrid();
    }

    resetGrid() {
        this.gridStartDate = new Date(this.today);
        this.renderRollingGrid();
    }

    updateGridLabel() {
        if (!this.dom.todayBtn) return;
        const opts = { month: 'long', year: 'numeric' };
        // Use the middle of the grid to Determine "Viewed Month" roughly, 
        // or just the Start Date? Start Date is fine.
        // Actually, let's add 10 days to gridStartDate to get the "center" month if it straddles?
        // Simple: Grid Start Date.
        this.dom.todayBtn.textContent = this.gridStartDate.toLocaleDateString('en-US', opts);

        // If it's NOT same month/year as today, maybe add styling?
        // For now, clean is better.
    }

    // --- MOBILE NAV (Fixed: 1 Day Increment) ---
    shiftMobileNav(offset) {
        this.mobileStartDate.setDate(this.mobileStartDate.getDate() + offset);
        this.renderMobile();
    }

    shiftMobileMonth(offset) {
        this.mobileStartDate.setMonth(this.mobileStartDate.getMonth() + offset);
        this.renderMobile();
    }

    renderMobile() {
        const slider = this.dom.mobileSlider;
        const list = this.dom.mobileList;
        slider.innerHTML = ''; list.innerHTML = '';

        // Mobile Window: Show 14 days
        for (let i = 0; i < 14; i++) {
            const d = new Date(this.mobileStartDate);
            d.setDate(this.mobileStartDate.getDate() + i);

            const card = document.createElement('div');
            const isActive = this.formatDateKey(d) === this.formatDateKey(this.mobileSelectedDate);
            card.className = `date-card ${isActive ? 'active' : ''}`;
            card.innerHTML = `
                <span class="day-name">${d.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase()}</span>
                <span class="day-num" style="font-weight:bold; font-size:18px;">${d.getDate()}</span>
            `;
            card.onclick = () => { this.mobileSelectedDate = d; this.renderMobile(); this.updateProgress(); };
            slider.appendChild(card);
        }

        this.updateMobileLabel();

        const key = this.formatDateKey(this.mobileSelectedDate);
        const relevantHabits = this.habits.filter(h => this.isHabitActive(h, this.mobileSelectedDate));

        if (relevantHabits.length === 0) list.innerHTML = `<div style="padding:40px; text-align:center; font-family:var(--font-headings); opacity:0.5;">No tasks active for this day.</div>`;

        relevantHabits.forEach(h => {
            const isDone = h.completed[key];
            const isFuture = this.mobileSelectedDate > this.today;

            const item = document.createElement('div');
            item.className = 'mobile-habit-card';
            item.innerHTML = `
                <div onclick="app.editHabit('${h.id}')" style="flex:1;">
                    <div style="font-family:var(--font-headings); font-size:18px; margin-bottom:4px;">${h.name}</div>
                </div>
                <div class="checkbox-ink ${isDone ? 'checked' : ''}" style="${isFuture ? 'opacity:0.3; border-style:dashed;' : ''}" 
                     onclick="${!isFuture ? `app.toggleHabit('${h.id}', '${key}')` : ''}">
                    ${isDone ? '✓' : ''}
                </div>
             `;
            list.appendChild(item);
        });
    }

    updateMobileLabel() {
        if (this.dom.mobileMonthDisplay) {
            const opts = { month: 'long', year: 'numeric' };
            // Use middle of window (+7 days) or just start? Start is fine for now.
            this.dom.mobileMonthDisplay.textContent = this.mobileStartDate.toLocaleDateString('en-US', opts);
        }
    }

    updateProgress() {
        const key = this.formatDateKey(this.today);
        let total = 0, done = 0;
        this.habits.forEach(h => {
            if (this.isHabitActive(h, this.today)) {
                total++;
                if (h.completed[key]) done++;
            }
        });
        const pct = total > 0 ? (done / total) * 100 : 0;
        this.dom.globalProgress.style.width = `${pct}%`;
    }

    renderAnalysis() {
        const container = this.dom.analysisContent;
        container.innerHTML = '';

        const d = new Date(this.today);
        const startOfMonth = new Date(d.getFullYear(), d.getMonth(), 1);
        const endOfMonth = new Date(d.getFullYear(), d.getMonth() + 1, 0);
        let M_expected = 0, M_done = 0;
        let perfectDays = 0;
        const dayCounts = { 0: 0, 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

        for (let loop = new Date(startOfMonth); loop <= endOfMonth; loop.setDate(loop.getDate() + 1)) {
            if (loop > this.today) break;
            const key = this.formatDateKey(loop);
            let dayDone = 0; let dayTasks = 0;
            this.habits.forEach(h => {
                if (this.isHabitActive(h, loop)) {
                    dayTasks++; M_expected++;
                    if (h.completed[key]) { M_done++; dayDone++; dayCounts[loop.getDay()]++; }
                }
            });
            if (dayTasks > 0 && dayDone === dayTasks) perfectDays++;
        }

        const consistency = M_expected > 0 ? Math.round((M_done / M_expected) * 100) : 0;
        const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
        let maxVal = -1; let bestDay = '-';
        for (let i = 0; i < 7; i++) { if (dayCounts[i] > maxVal && dayCounts[i] > 0) { maxVal = dayCounts[i]; bestDay = daysOfWeek[i]; } }

        let streak = 0;
        for (let i = 0; i < 365; i++) {
            const check = new Date(this.today); check.setDate(check.getDate() - i);
            const key = this.formatDateKey(check);
            let anyDone = this.habits.some(h => h.completed[key]);
            if (anyDone) streak++; else if (i > 0) break;
        }

        const createCard = (label, value, sub, full = false) => {
            const c = document.createElement('div');
            c.className = `stat-panel ${full ? 'full-width' : ''}`;
            c.innerHTML = `<div class="stat-label">${label}</div><div class="stat-value">${value}</div><div class="stat-sub">${sub}</div>`;
            container.appendChild(c);
        };

        createCard('Productivity', `${consistency}%`, 'Monthly Score');
        createCard('Streak', `${streak} Days`, 'Active Run');
        createCard('Perfect Days', perfectDays, '100% Completion');

        // Forced: History Card
        const totalJourneys = (this.history.success || 0) + (this.history.failure || 0);
        createCard('Journeys', `${this.history.success || 0} / ${totalJourneys}`, 'Success / Total Goals');

        // Forced: Render Chart
        setTimeout(() => this.renderChart(), 100);
    }

    renderChart() {
        const canvas = document.getElementById('paperChart');
        if (!canvas) return;
        if (typeof Chart === 'undefined') return;

        if (this.chart) { this.chart.destroy(); }

        const ctx = canvas.getContext('2d');
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, this.settings.theme === 'dark' ? 'rgba(255,255,255,0.2)' : 'rgba(26,26,26,0.2)');
        gradient.addColorStop(1, 'rgba(0,0,0,0)');

        const labels = [], data = [];
        for (let i = 13; i >= 0; i--) {
            const d = new Date(this.today);
            d.setDate(d.getDate() - i);
            const key = this.formatDateKey(d);
            labels.push(d.getDate());
            let count = 0;
            this.habits.forEach(h => { if (h.completed[key]) count++; });
            data.push(count);
        }

        const color = this.settings.theme === 'dark' ? '#ffffff' : '#1a1a1a';

        try {
            this.chart = new Chart(ctx, {
                type: 'line',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Total Habits',
                        data: data,
                        borderColor: color, borderWidth: 2, backgroundColor: gradient,
                        fill: true, tension: 0.4, pointRadius: 3, pointBackgroundColor: color
                    }]
                },
                options: {
                    responsive: true, maintainAspectRatio: false,
                    plugins: { legend: { display: false }, tooltip: { enabled: true } },
                    scales: {
                        x: { grid: { display: false }, ticks: { color: color, font: { family: 'Courier New' } } },
                        y: {
                            display: false,
                            beginAtZero: true,
                            max: Math.max(this.habits.length, 1) // Scale height to Total Habits
                        }
                    }
                }
            });
        } catch (e) { console.error("Chart Error", e); }
    }

    toggleHabit(id, key) {
        const targetDate = new Date(key); targetDate.setHours(0, 0, 0, 0);
        if (targetDate > this.today) return;

        const h = this.habits.find(x => x.id === id);
        if (h) {
            if (h.completed[key]) {
                delete h.completed[key];
                this.playSfx('uncheck'); // Uncheck sound
            } else {
                h.completed[key] = true;
                this.playSfx('check'); // Check sound
            }
            this.saveData(); this.render();
        }
    }

    editHabit(id) {
        const h = this.habits.find(x => x.id === id);
        this.dom.form.reset();
        document.getElementById('habitId').value = id;
        document.getElementById('habitName').value = h.name;
        this.dom.deleteBtn.style.display = 'block';
        if (h.duration) {
            this.dom.form.querySelector('#durationType').value = h.duration.type;
            this.dom.form.querySelector('#durationValue').value = h.duration.value || '';
            this.toggleDurationInput();
        }
        this.dom.modal.classList.add('active');
    }

    setupEventListeners() {
        this.dom.addBtn.onclick = () => {
            this.playSfx('add'); // Add button sound
            this.dom.form.reset(); document.getElementById('habitId').value = '';
            this.dom.deleteBtn.style.display = 'none';
            this.dom.modal.classList.add('active');
        };
        window.closeModal = () => this.dom.modal.classList.remove('active');

        // Settings Modal
        const setBtn = document.getElementById('settingsBtn');
        if (setBtn) setBtn.onclick = () => {
            this.playSfx('settings'); // Settings button sound
            document.getElementById('settingsModal').classList.add('active');
        };

        this.dom.form.onsubmit = (e) => {
            e.preventDefault();
            this.playSfx('save'); // Save sound
            const id = document.getElementById('habitId').value;
            const name = document.getElementById('habitName').value;
            const dType = document.getElementById('durationType').value;

            if (id) {
                const h = this.habits.find(x => x.id === id);
                h.name = name;
                h.duration = { type: dType, value: document.getElementById('durationValue').value };
            } else {
                this.habits.push({
                    id: Date.now().toString(), name,
                    startDate: new Date().toISOString(),
                    duration: { type: dType, value: document.getElementById('durationValue').value },
                    completed: {}, created: new Date().toISOString()
                });
            }
            this.saveData(); this.render(); closeModal();
        };

        const toggleTheme = () => {
            this.playSfx('theme'); // Theme toggle sound
            this.settings.theme = this.settings.theme === 'light' ? 'dark' : 'light';
            this.applyTheme(); this.saveData();
            this.renderChart();
        };
        // Bind to both potential buttons
        if (this.dom.themeToggle) this.dom.themeToggle.onclick = toggleTheme;
        const setToggle = document.getElementById('themeToggleInSettings');
        if (setToggle) setToggle.onclick = toggleTheme;

        const muteBtn = document.getElementById('muteToggleInSettings');
        if (muteBtn) muteBtn.onclick = () => this.toggleMute();

        if (this.dom.prevBtn) {
            this.dom.prevBtn.onclick = () => { this.shiftGrid(-1); this.playSfx('nav'); };
            this.dom.nextBtn.onclick = () => { this.shiftGrid(1); this.playSfx('nav'); };
            this.dom.todayBtn.onclick = () => { this.resetGrid(); this.playSfx('nav'); };
            this.dom.todayBtn.title = "Click to return to Today";

            if (this.dom.prevMonthBtn) this.dom.prevMonthBtn.onclick = () => { this.shiftMonth(-1); this.playSfx('nav'); };
            if (this.dom.nextMonthBtn) this.dom.nextMonthBtn.onclick = () => { this.shiftMonth(1); this.playSfx('nav'); };
        }

        if (this.dom.mobilePrevBtn) {
            this.dom.mobilePrevBtn.onclick = () => { this.shiftMobileNav(-1); this.playSfx('nav'); };
            this.dom.mobileNextBtn.onclick = () => { this.shiftMobileNav(1); this.playSfx('nav'); };

            if (this.dom.mobilePrevMonthBtn) this.dom.mobilePrevMonthBtn.onclick = () => { this.shiftMobileMonth(-1); this.playSfx('nav'); };
            if (this.dom.mobileNextMonthBtn) this.dom.mobileNextMonthBtn.onclick = () => { this.shiftMobileMonth(1); this.playSfx('nav'); };
        }

        // Import Listener
        const importInput = document.getElementById('importFile');
        if (importInput) {
            importInput.onchange = (e) => {
                const file = e.target.files[0];
                if (!file) return;

                const reader = new FileReader();
                reader.onload = (event) => {
                    try {
                        const data = JSON.parse(event.target.result);
                        if (data.habits && Array.isArray(data.habits)) {
                            if (confirm('This will overwrite your current data. Are you sure you want to restore?')) {
                                this.playSfx('save');
                                localStorage.setItem('habit-journal-v3', JSON.stringify(data));
                                location.reload();
                            }
                        } else {
                            alert('Invalid backup file.');
                        }
                    } catch (err) {
                        alert('Error parsing file.');
                    }
                };
                reader.readAsText(file);
                // Reset value to allow re-selecting same file
                e.target.value = '';
            };
        }

        const tabs = document.querySelectorAll('.nav-tab');
        const sections = document.querySelectorAll('.view-section');
        tabs.forEach(t => t.onclick = (e) => {
            this.playSfx('tab'); // Tab switch sound
            const tab = e.currentTarget;
            const target = tab.dataset.tab;

            // UI Active State
            tabs.forEach(x => x.classList.remove('active'));
            tab.classList.add('active');

            // Hide All
            sections.forEach(s => s.classList.add('hidden'));

            // Show Target
            if (target === 'journal') {
                document.getElementById('desktopGridView').classList.remove('hidden');
                document.getElementById('mobileView').classList.remove('hidden');
            } else if (target === 'analysis') {
                document.getElementById('analysisView').classList.remove('hidden');
                setTimeout(() => this.renderAnalysis(), 50);
            }
        });
    }

    deleteCurrentHabit() {
        if (confirm('Delete?')) {
            this.playSfx('delete'); // Delete sound
            this.habits = this.habits.filter(h => h.id !== document.getElementById('habitId').value);
            this.saveData(); this.render(); closeModal();
        }
    }

    toggleDurationInput() {
        const type = document.getElementById('durationType').value;
        const input = document.getElementById('durationValue');
        if (type === 'lifetime') {
            input.classList.add('hidden');
        } else {
            input.classList.remove('hidden');
            input.placeholder = `Number of ${type}`;
        }
    }

    checkExpiredHabits() {
        const now = new Date(); now.setHours(0, 0, 0, 0);
        const originalLen = this.habits.length;

        // Filter keeps active habits. We need to identify REMOVED ones to log them.
        const activeHabits = [];
        let statsUpdated = false;

        this.habits.forEach(h => {
            if (h.duration.type === 'lifetime') {
                activeHabits.push(h);
                return;
            }

            const start = new Date(h.startDate); start.setHours(0, 0, 0, 0);
            let end = new Date(start);
            const val = parseInt(h.duration.value);

            let expectedDays = 0;
            if (h.duration.type === 'days') { end.setDate(start.getDate() + val); expectedDays = val; }
            else if (h.duration.type === 'weeks') { end.setDate(start.getDate() + (val * 7)); expectedDays = val * 7; }
            else if (h.duration.type === 'months') { end.setMonth(start.getMonth() + val); expectedDays = Math.round((end - start) / (1000 * 60 * 60 * 24)); }

            // If Expired
            if (now >= end) {
                // Calculate Success
                let doneCount = 0;
                // Check every day in range
                for (let d = new Date(start); d < end; d.setDate(d.getDate() + 1)) {
                    const key = this.formatDateKey(d);
                    if (h.completed[key]) doneCount++;
                }

                // Success = 100% (or greater, just in case)
                if (doneCount >= expectedDays) {
                    this.history.success++;
                } else {
                    this.history.failure++;
                }
                statsUpdated = true;
                console.log(`Habit ${h.name} expired. Result: ${doneCount >= expectedDays ? 'Success' : 'Failure'}`);
            } else {
                activeHabits.push(h);
            }
        });

        this.habits = activeHabits;

        if (statsUpdated) {
            this.saveData();
        }
    }

    formatDateKey(d) { return d.toISOString().split('T')[0]; }
    applyTheme() {
        document.documentElement.setAttribute('data-theme', this.settings.theme);
        if (this.settings.ink) document.documentElement.setAttribute('data-color', this.settings.ink);
    }

    setInk(color) {
        this.playSfx('theme'); // Color change sound
        this.settings.ink = color;
        this.saveData();
        this.applyTheme();
        this.renderChart(); // colors change
    }

    toggleMute() {
        this.settings.muted = !this.settings.muted;
        this.saveData();
        this.updateMuteIcon();
        if (!this.settings.muted) this.playSfx('theme'); // Play sound to confirm unmute
    }

    updateMuteIcon() {
        const btn = document.getElementById('muteToggleInSettings');
        if (btn) btn.textContent = this.settings.muted ? '🔇' : '🔊';
    }

    toggleResetMenu() {
        const menu = document.getElementById('resetMenu');
        const btn = document.getElementById('resetMenuBtn');
        if (menu.classList.contains('hidden')) {
            menu.classList.remove('hidden');
            btn.style.display = 'none';
        } else {
            menu.classList.add('hidden');
        }
    }

    resetData(type) {
        if (!confirm("Are you sure? This cannot be undone.")) return;

        this.playSfx('delete'); // Reset/delete sound

        if (type === 'habits') {
            this.habits = [];
            this.saveData();
            this.render();
            // Close modal manually since we don't reload
            document.getElementById('settingsModal').classList.remove('active');
        } else if (type === 'stats') {
            // Reset history counters
            this.history = { success: 0, failure: 0 };

            // Reset all completion data for all habits
            this.habits.forEach(h => {
                h.completed = {};
            });

            this.saveData();
            this.render();
            document.getElementById('settingsModal').classList.remove('active');
        } else if (type === 'all') {
            localStorage.removeItem('habit-journal-v3');
            location.reload();
        }
    }

    exportData() {
        this.playSfx('save');
        const data = {
            habits: this.habits,
            settings: this.settings,
            history: this.history,
            exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const dateStr = new Date().toISOString().split('T')[0];
        a.download = `habit-journal-backup-${dateStr}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    triggerImport() {
        this.playSfx('tap');
        document.getElementById('importFile').click();
    }

    // --- AUDIO SYSTEM ---
    playSfx(type) {
        if (this.settings.muted) return;
        // Professional sound effects URLs
        const sounds = {
            'check': './check.mp3', // Local Custom Sound
            'uncheck': './erase.mp3', // Erase sound
            'nav': './flip.mp3', // Page flip
            'add': './tap.mp3', // Tap
            'save': './tap.mp3', // Tap
            'delete': './delete.mp3', // Delete sound
            'settings': './tap.mp3', // Tap
            'theme': './tap.mp3', // Tap
            'tab': './flip.mp3' // Page flip
        };

        const soundUrl = sounds[type];
        if (!soundUrl) return;

        try {
            const audio = new Audio(soundUrl);
            // Increase volume for erase (uncheck) to 50% as requested
            audio.volume = (type === 'uncheck') ? 0.5 : 0.25;
            audio.playbackRate = 1.1; // Slightly faster for snappier feel
            audio.play().catch(e => {
                // Fallback to Web Audio API if file fails
                this.fallbackSfx(type);
            });
        } catch (e) {
            this.fallbackSfx(type);
        }
    }

    // Fallback Web Audio API sounds
    fallbackSfx(type) {
        if (!window.AudioContext) return;
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.connect(gain);
        gain.connect(ctx.destination);

        if (type === 'check' || type === 'save') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(800, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(300, ctx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.15, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
            osc.start(); osc.stop(ctx.currentTime + 0.1);
        } else if (type === 'uncheck' || type === 'delete') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(400, ctx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);
            osc.start(); osc.stop(ctx.currentTime + 0.15);
        } else {
            // Default click
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, ctx.currentTime);
            gain.gain.setValueAtTime(0.1, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
            osc.start(); osc.stop(ctx.currentTime + 0.08);
        }
    }
}

window.app = new HabitTracker();

// Register Service Worker for PWA
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('./sw.js')
            .then(reg => console.log('Service Worker registered', reg))
            .catch(err => console.log('Service Worker registration failed', err));
    });
}