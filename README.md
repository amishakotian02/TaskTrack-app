# TaskTrack-app
TaskTrack-app is the react based task mangement application.

# TaskTrack 📋

TaskTrack is a simple task management app I built using React. I made this project to practice React concepts while building something that can actually be useful for managing everyday tasks.

With TaskTrack, you can add tasks, set their priority and category, choose a deadline, and keep track of how many tasks you have completed.

## What can you do with TaskTrack?

* Add new tasks
* Set a priority: High, Medium, or Low
* Choose a category: General, Personal, or Work
* Add a deadline to a task
* Mark tasks as completed
* Undo a completed task
* Delete individual tasks
* Clear all tasks
* See your task completion progress
* Select a date in the calendar to see tasks due on that day
* Tasks are saved in Local Storage, so they don't disappear when the page is refreshed

## Built With

* React.js
* JavaScript
* HTML
* CSS
* Vite
* Local Storage

## Project Structure

```text
TaskTrack/
│
├── src/
│   ├── Component/
│   │   ├── Taskform.jsx
│   │   ├── Tasklist.jsx
│   │   ├── Progresstracker.jsx
│   │   └── Calendar.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
│
├── public/
├── package.json
├── package-lock.json
└── README.md
```

## Getting Started

If you want to run this project on your computer:

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the project folder

```bash
cd TaskTrack
```

### 3. Install the required packages

```bash
npm install
```

### 4. Start the project

```bash
npm run dev
```

The project will start on the local development server. Open the link shown in the terminal in your browser.

## How I Built It

I divided the application into smaller React components so that each part has its own responsibility.

* `Taskform` handles adding tasks and taking the task details from the user.
* `Tasklist` displays the tasks and handles completing and deleting them.
* `Progresstracker` calculates and displays the completed task progress.
* `Calendar` lets you select a date and see the tasks that have a deadline on that date.
* `App` manages the main task state and passes the required data to the components.

I also used React's `useState` and `useEffect` while building the application.

## What I Learned

This project helped me get more comfortable with React, especially:

* Managing state with `useState`
* Using `useEffect`
* Passing data through props
* Creating reusable components
* Handling forms and input fields
* Adding and updating objects in an array
* Filtering tasks
* Working with Local Storage
* Conditional rendering
* Styling a React application with CSS

## Future Improvements

There are a few things I would like to add later:

* Edit task option
* Search and filter tasks
* Sort tasks by priority or deadline
* Better monthly calendar view
* Task reminders
* Dark mode
* User login and cloud storage

## About the Project

I built TaskTrack as a hands-on React project while learning frontend development. Instead of just following a tutorial, I wanted to add features like priorities, categories, deadlines, progress tracking, and a calendar to make it a little more practical.

---

**Made by Amisha D. Kotian**

