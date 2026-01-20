# 🚀 Habit Tracker PWA - Setup Instructions

## 📋 Quick Start

Your Habit Tracker PWA has been created successfully! Follow these steps to get started:

## 🖥️ For Desktop/PC

### Method 1: Local File Access (Simplest)
1. Navigate to: `C:\Users\Admin\Documents\Habit Tracker`
2. Double-click `index.html`
3. The app will open in your default browser
4. Start tracking your habits!

### Method 2: Local Web Server (Recommended for PWA features)
For full PWA functionality (installation, offline mode), you need a local server:

#### Option A: Using Python (if installed)
```bash
cd "C:\Users\Admin\Documents\Habit Tracker"
python -m http.server 8000
```
Then open: `http://localhost:8000`

#### Option B: Using Node.js (if installed)
```bash
cd "C:\Users\Admin\Documents\Habit Tracker"
npx serve
```

#### Option C: Using Live Server (VS Code Extension)
1. Open folder in VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"

### Method 3: Install as Desktop App
1. Open the app in Chrome, Edge, or Brave browser
2. Look for the install icon (⊕) in the address bar
3. Click "Install" or go to Menu → "Install Habit Tracker"
4. The app will be installed as a standalone desktop application
5. Find it in your Start Menu or Applications folder

## 📱 For Mobile Phone/Tablet

### Android (Chrome)
1. **Transfer files** to your phone:
   - Email yourself the folder as a zip
   - Use Google Drive/Dropbox
   - Use USB cable to transfer to Downloads
   
2. **Host locally** (recommended):
   - Use "Simple HTTP Server" app from Play Store
   - Point it to the Habit Tracker folder
   - Access via the provided local URL

3. **Or use a cloud hosting**:
   - Upload folder to GitHub Pages, Netlify, or Vercel (free)
   - Access via the provided URL

4. **Install as App**:
   - Open the URL in Chrome
   - Tap the menu (⋮) → "Add to Home Screen"
   - The icon will appear on your home screen
   - Opens like a native app!

### iOS (Safari)
1. Transfer files to your iPhone/iPad
2. Host the app (same methods as Android)
3. Open in Safari
4. Tap Share button (📤) → "Add to Home Screen"
5. Name it "Habit Tracker" and tap "Add"
6. The app appears on your home screen

### Alternative: Use Free Hosting
For easiest mobile access, host your app online (100% free):

#### GitHub Pages (Recommended)
1. Create a GitHub account at github.com
2. Create a new repository named "habit-tracker"
3. Upload all files from the Habit Tracker folder
4. Go to Settings → Pages
5. Enable GitHub Pages from main branch
6. Your app will be live at: `https://yourusername.github.io/habit-tracker`
7. Access this URL from any device!

## 🎯 First Time Setup

Once the app is running:

1. **Add Your First Habit**
   - Click "Add Habit" button
   - Enter name (e.g., "Morning Exercise")
   - Set monthly goal (e.g., 20 days)
   - Choose a color and icon
   - Click "Save Habit"

2. **Start Tracking**
   - Click on days to mark them complete
   - Green = completed, Gray = not done
   - Watch your progress bars update!

3. **Explore Features**
   - 📊 **Dashboard**: See overall stats
   - ✅ **Habits**: Daily tracking
   - 📈 **Analysis**: Performance insights
   - 📉 **Charts**: Visual trends

## ⚙️ Settings & Features

### Theme Toggle
- Click the 🌙/☀️ icon to switch between Dark and Light mode
- Your preference is saved automatically

### Data Management
- Click ⚙️ (Settings) to:
  - Export data as JSON (backup)
  - Export data as CSV (for Excel)
  - Import previous backups

### View Options
- Toggle between Table and Card view
- Switch months using the dropdown
- Reorder habits by dragging

## 💡 Pro Tips

1. **Set Realistic Goals**: Start with achievable targets (15-20 days)
2. **Daily Check-ins**: Review at the same time each day
3. **Use Color Coding**: Group similar habits with same colors
4. **Monitor Analysis**: Check weekly to spot patterns
5. **Export Regularly**: Backup your data monthly

## 🔧 Troubleshooting

### App won't install as PWA
- Make sure you're using a supported browser (Chrome, Edge, Safari)
- Access via http:// or https:// (not file://)
- Try a local server setup

### Data not saving
- Check browser's local storage isn't disabled
- Ensure you have storage space available
- Export data as backup

### Icons not showing
- If icons appear as placeholder, you can:
  - Open `generate-icons.html` in browser
  - Download the generated PNG icons
  - They'll work even better than SVG

### Charts not rendering
- Refresh the page
- Make sure you have at least one habit with data
- Clear browser cache if issue persists

## 📊 Usage Tips

### Best Practices
- ✅ Check habits daily before bed
- ✅ Start with 3-5 habits maximum
- ✅ Increase goals gradually
- ✅ Review weekly in Analysis tab
- ✅ Export data monthly as backup

### Habit Ideas
- 💪 Exercise (20 days/month)
- 📚 Reading (15 days/month)
- 💧 Drink 8 glasses of water (25 days/month)
- 🧘 Meditation (20 days/month)
- 🎯 Work on side project (15 days/month)

## 🌟 Advanced Features

### Week-by-Week Tracking
- Scroll down in Habits tab to see weekly breakdown
- Each week shows completion percentage
- Identify strong and weak weeks

### Goal Comparison
- Analysis tab shows Goal vs Actual for each habit
- See which habits need more attention
- Top 3 and Bottom 3 rankings

### Multi-Month Tracking
- Switch months in the dropdown
- Compare performance across months
- Track long-term trends

## 📱 Offline Usage

Once installed as PWA:
- ✅ Works without internet
- ✅ Data stored locally on device
- ✅ Fast load times
- ✅ Push notifications (future feature)

## 🆘 Need Help?

### Common Questions

**Q: Can I use this on multiple devices?**
A: Currently, data is stored locally per device. Export/import to sync manually. Cloud sync coming in future updates.

**Q: Is my data private?**
A: 100% private! Everything is stored on YOUR device only. Nothing is sent to any server.

**Q: Can I track more than 31 days?**
A: The system adapts to each month automatically (28-31 days).

**Q: What if I miss a day?**
A: Just leave it unchecked. The app calculates percentages based on the current date.

## 🔄 Updates

To update the app:
1. Download new version
2. Export your data first (backup!)
3. Replace old files with new ones
4. Import your data back
5. Clear browser cache if needed

## 📝 Files Included

- `index.html` - Main app interface
- `app.js` - Application logic
- `sw.js` - Service worker for offline mode
- `manifest.json` - PWA configuration
- `icon-192.svg` - Small app icon
- `icon-512.svg` - Large app icon
- `generate-icons.html` - Icon generator tool
- `README.md` - Feature documentation
- `SETUP.md` - This file!

## ✅ Verification Checklist

- [ ] App opens in browser
- [ ] Can add a habit
- [ ] Can click days to mark complete
- [ ] Progress bars update correctly
- [ ] Dashboard shows statistics
- [ ] Can switch between tabs
- [ ] Theme toggle works
- [ ] Export/Import functions work
- [ ] App installs as PWA (optional)

## 🎉 You're All Set!

Start building better habits today! The app is completely yours to customize and use.

**Remember**: Consistency beats perfection. Track your progress, celebrate wins, and keep improving! 🚀

---

**Version**: 1.0.0  
**Last Updated**: January 2026  
**License**: Free to use and modify