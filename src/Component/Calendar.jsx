import React, { useState } from 'react'

export default function Calendar({ tasks }) {

  const [selectedDate, setSelectedDate] = useState('')

  const tasksForSelectedDate = tasks.filter(
    (task) => task.deadline === selectedDate
  )

  return (
    <div className="calendar">

      <h2>📅 Task Calendar</h2>

      <input
        type="date"
        value={selectedDate}
        onChange={(e) => setSelectedDate(e.target.value)}
      />

      {selectedDate && (
        <div className="date-tasks">

          <h3>
            Tasks for {selectedDate}
          </h3>

          {tasksForSelectedDate.length > 0 ? (

            <ul>
              {tasksForSelectedDate.map((task, index) => (

                <li key={index}>
                  <strong>{task.text}</strong>

                  <span>
                    {' '}({task.priority}, {task.category})
                  </span>

                </li>

              ))}
            </ul>

          ) : (

            <p>No tasks due on this date 🎉</p>

          )}

        </div>
      )}

    </div>
  )
}