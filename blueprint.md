# Classroom Queueing Application

## Overview

This application provides a real-time queuing system for a classroom environment. Students can join queues for questions or pass-offs, and teaching assistants (TAs) can manage these queues from a separate interface. The application uses Next.js for the frontend and Firebase Realtime Database for data synchronization.

## Features

### Student View
- **Station Number:** Students identify themselves with a unique station number.
- **Queue Management:** Students can join a "Question Queue" or a "Pass-off Queue".
- **Real-time Updates:** The view updates in real-time to show the student's position in the queue.
- **Cancellation:** Students can cancel their request and leave the queue.
- **Connection Status:** A visual indicator shows the connection status to the server.
- **Mobile-First Design:** The interface is optimized for mobile devices.

### TA View
- **Password Protection:** The TA view is protected by a hardcoded password.
- **Queue Visualization:** TAs can see both the "Question Queue" and "Pass-off Queue" in a two-column layout.
- **Queue Control:** TAs can remove individual students from the queues or clear all queues at once.
- **Presenter Mode:** A special mode displays a QR code and URL for students to easily access the application.
- **Responsive Design:** The interface is designed to work well on projectors, laptops, and mobile devices.

## Technical Stack
- **Frontend:** Next.js (App Router)
- **Real-time Data:** Firebase Realtime Database
- **Styling:** Tailwind CSS

## Plan

1.  **Firebase Setup:**
    *   Configure Firebase Realtime Database for the project.
    *   Set up security rules for the database.
2.  **Backend Logic (Server Actions):**
    *   Implement server-side functions to handle:
        *   TA authentication.
        *   Adding/removing students from queues.
        *   Clearing queues.
3.  **Frontend Development:**
    *   **Student View:**
        *   Create the station number input form.
        *   Build the main queueing interface.
        *   Integrate Firebase for real-time data updates.
    *   **TA View:**
        *   Create the TA login page.
        *   Develop the queue management dashboard.
        *   Implement the presenter mode with a QR code.
4.  **Styling and Design:**
    *   Apply a modern and intuitive design to both views.
    *   Ensure the application is responsive and accessible.
