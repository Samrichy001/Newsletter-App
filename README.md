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

![Desktop preview](https://github.com/Samrichy001/Newsletter-App/blob/master/src/assets/Screenshot%202026-11-29%20180608.png)

### Links

- Live Site URL: https://newsletter-app-z187.netlify.app
- Solution URL: https://www.frontendmentor.io/challenges/newsletter-signup-form-with-success-message-3FC1AZbNrv?tab=submit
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
   git clone https://github.com/Samrichy001/newsletter-signup.git
   cd newsletter-signup
   ```

## Project Structure
src/
├── App.jsx                     # Root component; toggles form ↔ popup
├── App.css                     # Global styles (page background)
├── assets/                     # SVG illustrations and icons
│   ├── illustration-sign-up-desktop.svg
│   ├── illustration-sign-up-mobile.svg
│   ├── illustration-sign-up-tablet.svg
│   ├── icon-list.svg
│   └── fonts/Roboto-Bold.ttf
└── Components/
    ├── Container.jsx           # Two-column layout wrapper
    ├── container.module.css
    ├── Image.jsx               # Responsive illustration switcher
    ├── image.module.css
    ├── stayUpdated.jsx         # Form, validation, and submit logic
    ├── stayupdated.module.css
    ├── Popup.jsx               # Success message screen
    ├── popup.module.css
    ├── Error.jsx               # Inline validation message
    └── error.module.css

  ## How It Works
1. State lives in App.jsx — mail (the email string) and
showPopup (whether the success screen is visible) are the two
pieces of shared state.

2. StayUpdated.jsx handles validation — on submit, the email is
tested against a regex:

Empty → error

Fails the regex → error

Valid → showPopup becomes true

3. App.jsx conditionally renders either the form
(<Container>) or the success screen (<Popup>) based on
showPopup.

4. Responsive illustration — Image.jsx renders all three
illustrations, and CSS media queries at max-width: 768px hide/show
the appropriate one.

## What I Learned
Structuring a multi-component React app with scoped CSS Modules

Lifting state up so sibling components (Container ↔ Popup) can
share it

Handling form validation without native required (using
noValidate + a custom regex)

Swapping images responsively without JavaScript

## Author
Frontend Mentor — @ySamrichy001
GitHub — @Samrichy001
