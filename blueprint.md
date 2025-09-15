# TA Queue Application

## Overview

This application provides a real-time queueing system for teaching assistants (TAs) and students in a lab environment. It allows students to join queues for questions or pass-offs, and TAs to manage these queues.

## Features

*   **Real-time Queue Updates:** The application uses Firebase Realtime Database to ensure that the queues are always up-to-date.
*   **TA Authentication:** TAs can log in with a password to access administrative controls.
*   **Queue Management:** TAs can clear individual queues (questions or pass-offs) or all queues at once.
*   **Station Map:** A visual representation of the lab stations shows which stations are occupied and for what purpose (question or pass-off).

## Design

*   **Dark Theme:** The application uses a dark theme for a modern look and feel.
*   **Component-based:** The UI is built with React components, making it modular and easy to maintain.
*   **Responsive:** The layout is designed to work on both desktop and mobile devices.

## Current Plan

This is the initial version of the application. Future improvements could include:

*   More secure TA authentication (e.g., using Firebase Authentication).
*   The ability for students to see their position in the queue.
*   Notifications for students when it's their turn.
