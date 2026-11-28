# Newsletter Sign-up Form

A responsive newsletter subscription form built with React. Users can
enter their email address, have it validated, and see a success message
confirming their subscription.

This is a solution to the [Newsletter sign-up form with success message
challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv).

## Table of Contents

- [Overview](#overview)
  - [The Challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [Built With](#built-with)
- [Features](#features)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [How It Works](#how-it-works)
- [What I Learned](#what-i-learned)
- [Author](#author)

## Overview

### The Challenge

Users should be able to:

- Add their email and submit the form
- See a success message with their email after successfully submitting
- See form validation errors if:
  - The field is empty
  - The email address is not formatted correctly
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

![Desktop preview](./screenshots/desktop-preview.png)

### Links

- Live Site URL: [Add your deployed URL here]
- Solution URL: [Add your Frontend Mentor solution URL]

## Built With

- [React](https://react.dev/) — component-based UI
- [Vite](https://vitejs.dev/) — build tool and dev server
- CSS Modules — scoped component styling
- CSS Flexbox
- CSS media queries for responsive design
- Semantic HTML5

## Features

- **Email validation** using a regular expression — invalid emails
  trigger an inline error message and highlighted input
- **Success popup** that displays the submitted email address
- **Responsive images** — separate desktop, tablet, and mobile SVG
  illustrations swapped via CSS media queries
- **Scoped styles** via CSS Modules to avoid class-name collisions
- **Accessible form** with a proper label, keyboard support, and
  error messaging

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- npm (or yarn / pnpm)

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/newsletter-signup.git
   cd newsletter-signup
   ```
