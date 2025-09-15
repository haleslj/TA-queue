# TA Queue Application Blueprint

## Overview

This document outlines the architecture and features of the TA Queue application, a tool designed to manage student questions and pass-off requests in a lab or classroom environment. The application provides a separate interface for students and TAs, ensuring a smooth and efficient workflow for both.

## Implemented Features

### Student Workflow

- **Station-centric login:** Students begin by entering their station number on the main page. This number can be any integer, offering flexibility in different environments.
- **Dynamic station page:** After entering a station number, students are directed to a dedicated page for their station. This page displays the current queue status and provides options to join either the "Question" or "Pass-off" queue.
- **Real-time queue status:** The station page shows the student's current position in the queue, updated in real-time. If a student is not in a queue, the page displays the number of students currently in each queue.
- **Join and leave queues:** Students can join a queue by clicking one of the two buttons. If they are already in a queue, the buttons are replaced with their current status and an option to leave the queue.

### TA Workflow

- **Dedicated TA dashboard:** TAs have a separate dashboard, accessible via a link on the main page. The dashboard provides a comprehensive overview of both the "Question" and "Pass-off" queues.
- **TA authentication:** The TA dashboard is protected by a simple password authentication system. TAs must enter a password to access the dashboard.
- **Real-time queue updates:** The TA dashboard now updates in real-time, polling for changes every 5 seconds. This ensures that TAs always have the most up-to-date view of the queues.
- **Individual student removal:** TAs can now remove individual students from either queue by clicking a "Remove" button next to the student's station number.
- **Queue management:** TAs can view all students in each queue, along with their station numbers and the time they joined. They can remove individual students from the queue or clear the entire queue at once.
- **Station map:** The dashboard includes a visual map of all lab stations, color-coded to indicate whether a station is empty, has a student with a question, or has a student waiting for a pass-off.

### Styling and Design

- **Modern and clean aesthetic:** The application features a dark theme with a clean and intuitive layout.
- **Improved typography:** A modern, readable font has been applied throughout the application.
- **Subtle background texture:** A subtle noise texture has been added to the background for a more premium feel.

## Planned Changes

- **Improved visual design:** I will continue to enhance the visual design of the application, focusing on creating a more polished and engaging user experience.
- **Persistent TA authentication:** I will implement a more robust authentication system for the TA dashboard that persists across page refreshes.
