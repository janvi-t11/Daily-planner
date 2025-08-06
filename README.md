# Daily Planner App

A modern, interactive daily planner application built with React, TypeScript, and Tailwind CSS. Schedule your day with smart reminders and calendar integration.

## Features

### 📅 **Interactive Calendar**
- Monthly calendar view with task indicators
- Color-coded priority indicators
- Easy date navigation
- Today highlighting

### ⏰ **Smart Scheduling**
- Add tasks with specific times and durations
- Priority levels (High, Medium, Low)
- Category organization
- Task completion tracking

### 🔔 **Reminder System**
- Multiple reminder options:
  - 5 minutes before
  - 15 minutes before
  - 30 minutes before
  - 1 hour before
  - 1 day before
- Visual reminder indicators

### 🎨 **Modern UI/UX**
- Responsive design for all devices
- Smooth animations and transitions
- Intuitive drag-and-drop interface
- Beautiful gradient backgrounds
- Interactive task cards

### 💾 **Data Persistence**
- Local storage for task data
- Automatic data saving
- No external dependencies

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

### Building for Production

```bash
npm run build
```

## How to Use

### Adding Tasks
1. Click the "Add Task" button
2. Fill in the task details:
   - **Title** (required)
   - **Description** (optional)
   - **Time** and **Duration**
   - **Priority** level
   - **Category** (optional)
   - **Reminder** settings
3. Click "Add Task" to save

### Managing Tasks
- **Complete tasks**: Click the circle icon next to task titles
- **Edit tasks**: Click the edit (pencil) icon
- **Delete tasks**: Click the trash icon
- **View details**: Hover over task cards for additional information

### Calendar Navigation
- Use the arrow buttons to navigate between months
- Click on any date to view that day's schedule
- Today's date is highlighted in blue
- Selected date is highlighted in dark blue
- Task indicators show priority colors

## Technology Stack

- **React 18** - Modern React with hooks
- **TypeScript** - Type safety and better development experience
- **Tailwind CSS** - Utility-first CSS framework
- **date-fns** - Modern date manipulation library
- **Lucide React** - Beautiful, customizable icons
- **Local Storage** - Client-side data persistence

## Project Structure

```
src/
├── components/
│   ├── Calendar.tsx          # Interactive calendar component
│   ├── DailySchedule.tsx     # Daily task schedule view
│   └── AddTaskModal.tsx      # Task creation/editing modal
├── types.ts                  # TypeScript type definitions
├── App.tsx                   # Main application component
├── index.tsx                 # React entry point
└── index.css                 # Global styles and Tailwind imports
```

## Features in Detail

### Task Management
- **CRUD Operations**: Create, Read, Update, Delete tasks
- **Priority System**: Visual priority indicators with color coding
- **Completion Tracking**: Mark tasks as complete with visual feedback
- **Time Management**: Set specific times and durations for tasks

### Calendar Integration
- **Monthly View**: Navigate through months easily
- **Task Indicators**: Visual dots show tasks on calendar days
- **Priority Colors**: Different colors for different priority levels
- **Date Selection**: Click any date to view its schedule

### Reminder System
- **Flexible Timing**: Choose from multiple reminder intervals
- **Visual Indicators**: Bell icons show reminder status
- **Smart Defaults**: Sensible default values for new tasks

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Desktop Friendly**: Full-featured desktop experience
- **Touch Friendly**: Large touch targets for mobile users

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

Feel free to submit issues and enhancement requests!

## License

This project is open source and available under the MIT License. 