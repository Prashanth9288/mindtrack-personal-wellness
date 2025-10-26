# 📧 Email Notifications Setup Guide

## ✅ **Email Notification System Implemented!**

Your MindTrack app now supports **email notifications** for habit reminders! Here's everything you need to know:

## 🚀 **Features Implemented:**

### **1. Email Reminders**
- ⏰ **Scheduled Reminders**: Get email notifications at your specified time and days
- 📧 **Beautiful Email Templates**: Professional, responsive email designs
- 🎯 **Personalized Messages**: Custom messages with your name and habit details

### **2. Streak Celebrations**
- 🎉 **Milestone Notifications**: Celebrate 7, 14, 30, 60, 90, 100+ day streaks
- 🔥 **Motivational Messages**: Encouraging emails to keep you going
- 📊 **Progress Tracking**: Automatic streak detection and celebration

### **3. Smart Scheduling**
- 📅 **Day-Specific Reminders**: Choose which days to receive reminders
- ⏰ **Time-Based Notifications**: Set exact times for your reminders
- 🔄 **Automatic Updates**: Reminders update when you modify habits

## 🛠️ **Setup Instructions:**

### **Step 1: Install Required Packages**
```bash
cd backend
npm install nodemailer node-cron
```

### **Step 2: Configure Email Settings**

1. **Create a `.env` file** in the `backend` directory:
```env
# Email configuration for habit reminders
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

2. **For Gmail Users:**
   - Enable 2-Factor Authentication
   - Generate an App Password:
     - Go to Google Account Settings
     - Security → 2-Step Verification → App passwords
     - Generate password for "Mail"
     - Use this password in `EMAIL_PASS`

3. **For Other Email Providers:**
   - Update the email service in `backend/services/emailService.js`
   - Configure appropriate SMTP settings

### **Step 3: Test Email Functionality**
```bash
cd backend
node test-email.js
```

### **Step 4: Start the Application**
```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend  
cd frontend
npm start
```

## 📧 **Email Templates:**

### **Habit Reminder Email:**
- 🎯 **Subject**: "🔔 Habit Reminder: [Habit Name]"
- 📝 **Content**: Personalized message with habit details
- 🔗 **Action Button**: "Track Your Progress" link

### **Streak Celebration Email:**
- 🎉 **Subject**: "🎉 Amazing! [X] day streak for [Habit Name]"
- 🏆 **Content**: Motivational celebration message
- 📊 **Details**: Streak count and encouragement

## 🎛️ **How to Use:**

### **1. Create a Habit with Reminders:**
1. Go to Dashboard → "Create Habit"
2. Fill in habit details
3. ✅ **Check "Enable email reminders"**
4. ⏰ **Set reminder time** (e.g., 09:00)
5. 📅 **Select reminder days** (Mon, Tue, Wed, etc.)
6. 💾 **Save the habit**

### **2. Test Reminders:**
- Use the test endpoint: `POST /api/habits/test-reminder/:habitId`
- Or wait for the scheduled time to receive emails

### **3. Manage Reminders:**
- **Edit**: Update habit → Change reminder settings
- **Disable**: Uncheck "Enable email reminders"
- **Delete**: Deleting a habit automatically cancels reminders

## 🔧 **Technical Details:**

### **Backend Services:**
- **`emailService.js`**: Handles email sending with Nodemailer
- **`reminderScheduler.js`**: Manages cron jobs and scheduling
- **Updated `habits.js`**: Integrates reminders with habit CRUD operations

### **Frontend Updates:**
- **Enhanced CreateHabitModal**: Added email notification options
- **User-Friendly Interface**: Clear instructions and helpful tips
- **Visual Feedback**: Information boxes explaining email features

### **Database Integration:**
- **Existing Habit Model**: Already supports reminder fields
- **Automatic Scheduling**: Reminders are scheduled when habits are created
- **Dynamic Updates**: Reminders update when habits are modified

## 🚨 **Troubleshooting:**

### **Common Issues:**

1. **"Email not sent" errors:**
   - Check email credentials in `.env`
   - Verify app password for Gmail
   - Check internet connection

2. **Reminders not working:**
   - Ensure server is running
   - Check console logs for errors
   - Verify habit has `reminder.enabled: true`

3. **Test emails not received:**
   - Check spam folder
   - Verify email address is correct
   - Test with a different email provider

### **Debug Commands:**
```bash
# Check if reminder scheduler is running
# Look for: "Reminder scheduler started successfully"

# Test email functionality
node backend/test-email.js

# Check server logs for email errors
# Look for: "Email sent successfully" or error messages
```

## 🎯 **Next Steps:**

1. **Configure your email settings** in `.env`
2. **Test the email functionality** with the test script
3. **Create a habit with reminders** in the app
4. **Verify you receive emails** at the scheduled time
5. **Enjoy your automated habit tracking!** 🎉

## 📱 **User Experience:**

- **Seamless Integration**: Email reminders work automatically
- **Professional Design**: Beautiful, responsive email templates
- **Smart Scheduling**: Only sends reminders on selected days
- **Motivational Content**: Encouraging messages to keep you on track
- **Easy Management**: Simple on/off toggle for reminders

Your MindTrack app now has a complete email notification system! Users will receive timely, beautiful email reminders to help them build and maintain their habits. 🌟
