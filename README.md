# Clerk Auth Test

A React application demonstrating authentication using Clerk, featuring a landing page and todo app functionality.

## Screenshots

### Landing Page
![Landing Page](src/assets/LandingPage.png)

### Todo App
![Todo App](src/assets/todos.png)

## Features

- 🔐 **Authentication**: Secure user authentication powered by Clerk
- 📝 **Todo Management**: Full-featured todo application for authenticated users
- 🎨 **Modern UI**: Beautiful interface built with Tailwind CSS
- ⚡ **Fast Development**: Built with Vite for lightning-fast development experience
- 📱 **Responsive Design**: Works seamlessly across all device sizes

## Tech Stack

- **Frontend**: React 19.1.1
- **Build Tool**: Vite 7.1.2
- **Authentication**: Clerk React 5.46.1
- **Styling**: Tailwind CSS 4.1.13
- **Icons**: Heroicons React 2.2.0
- **Linting**: ESLint 9.33.0

## Prerequisites

Before running this project, make sure you have:

- Node.js (version 18 or higher)
- npm or yarn package manager
- A Clerk account and publishable key

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd clerk-auth-test
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory and add your Clerk publishable key:
   ```env
   VITE_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key_here
   ```

## Usage

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Building for Production

Build the application:
```bash
npm run build
```

### Preview Production Build

Preview the production build locally:
```bash
npm run preview
```

### Linting

Run ESLint to check for code issues:
```bash
npm run lint
```

## Project Structure
