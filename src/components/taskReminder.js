// Request notification permission on page load
if ('Notification' in window) {
    Notification.requestPermission();
}

// Example: Array of reminders with { title, dueTime } (dueTime as Date object)
const reminders = [
    { title: "Meeting with team", dueTime: new Date(Date.now() + 60000) }, // 1 min from now
    // ...add more reminders
];

// Function to check and show notifications for due reminders
function checkReminders() {
    const now = new Date();
    reminders.forEach(reminder => {
        // If reminder is due and not already notified
        if (!reminder.notified && reminder.dueTime <= now) {
            if (Notification.permission === "granted") {
                new Notification("Task Reminder", {
                    body: reminder.title,
                });
                reminder.notified = true; // Mark as notified
            }
        }
    });
}

// Check reminders every minute
setInterval(checkReminders, 60000);

// Optionally, run once on load
checkReminders();