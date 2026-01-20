# Habit Tracker PWA

A fully dynamic and highly customizable Progressive Web App for tracking habits on web browsers and mobile devices.

## Features

### ✅ Core Functionality
- **Add, Edit, Delete Habits** - Full CRUD operations
- **Enable/Disable Habits** - Temporarily pause habits without deletion
- **Drag & Drop Reordering** - Organize habits by priority
- **Custom Colors & Icons** - Personalize each habit
- **Monthly Goals** - Set target days for each habit

### 📊 Tracking & Analytics
- **Daily Tracking** - Check off completed days with visual calendar
- **Automatic Calculations** - Completion percentages, done/missed days
- **Weekly Sections** - View progress by week
- **Progress Bars** - Visual indicators with color coding
- **Dashboard Overview** - Key metrics at a glance

### 📈 Analysis & Visualization
- **Goal vs Actual Comparison** - Track performance against targets
- **Top 3 & Bottom 3 Rankings** - Identify strong and weak habits
- **Consistency Charts** - Line graphs showing trends
- **7-Day Summary** - Recent performance snapshot

### 💾 Data Management
- **Local Storage** - All data saved locally, never lost
- **Export to JSON/CSV** - Backup your data
- **Import Data** - Restore from previous exports
- **No Internet Required** - Works completely offline

### 🎨 Customization
- **Dark/Light Mode** - Choose your preferred theme
- **Responsive Design** - Works on phone, tablet, and desktop
- **Clean Minimal UI** - Focus on what matters
- **Table/Card View Toggle** - Multiple viewing options

### 📱 Progressive Web App
- **Installable** - Add to home screen on mobile/desktop
- **Offline Support** - Works without internet
- **Fast & Reliable** - Cached for instant loading

## Installation

### Web Browser
1. Open `index.html` in any modern web browser
2. Click the install button (if supported) or add to home screen

### Mobile
1. Open the app in your mobile browser (Chrome, Safari, etc.)
2. Tap "Add to Home Screen" from the browser menu
3. The app will install like a native app

### Desktop
1. Open in Chrome, Edge, or other Chromium browsers
2. Look for the install icon in the address bar
3. Click "Install" to add as a desktop app

## Usage

### Adding a Habit
1. Click "Add Habit" button
2. Enter habit name (required)
3. Add description (optional)
4. Set monthly goal (number of days)
5. Choose a color and icon
6. Click "Save Habit"

### Tracking Daily
1. Go to "Habits" tab
2. Click on any day in the calendar grid
3. Green = completed, Gray = not done
4. Progress updates automatically

### Viewing Analytics
1. **Dashboard** - Overall performance summary
2. **Analysis** - Detailed goal vs actual comparison
3. **Charts** - Visual consistency trends

### Managing Data
1. Click the settings icon (⚙️)
2. Export data as JSON or CSV
3. Import previously exported data
4. All changes save automatically

## Technical Details

### Technologies Used
- Pure HTML5, CSS3, JavaScript
- LocalStorage API for data persistence
- Service Workers for offline functionality
- Canvas API for charts
- Responsive CSS Grid & Flexbox

### Browser Support
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+
- Mobile browsers (iOS Safari, Chrome Mobile)

### Storage
- All data stored in browser's LocalStorage
- No server required
- Data persists across sessions
- Export/import for backup

## File Structure

```
Habit Tracker/
├── index.html          # Main HTML file
├── app.js              # Application logic
├── sw.js               # Service Worker for PWA
├── manifest.json       # PWA manifest
├── icon-192.png        # App icon (192x192)
├── icon-512.png        # App icon (512x512)
└── README.md           # This file
```

## Key Features Implemented

✅ Fully dynamic with no hardcoded limits
✅ Local data storage (never lost)
✅ Add/edit/delete/disable habits
✅ Drag-and-drop reordering
✅ Custom colors and icons
✅ Monthly goal tracking
✅ Daily checkbox tracking
✅ Automatic calculations
✅ Weekly breakdown
✅ Progress bars with color coding
✅ Dashboard overview
✅ Analysis section
✅ Interactive charts
✅ Dark/Light mode
✅ Responsive design
✅ Export/Import (JSON & CSV)
✅ PWA installation
✅ Offline functionality

## Future Enhancements
- Habit streaks and badges
- Notifications/reminders
- Multiple habit categories
- Year-over-year comparison
- Habit templates library
- Cloud sync (optional)

## License
Free to use and modify for personal or commercial projects.

## Support
For issues or questions, check the code comments or modify as needed.