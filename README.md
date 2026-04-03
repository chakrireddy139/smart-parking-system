# Smart Parking System - SCM Project

A modern, professional Smart Parking Management System built to demonstrate Software Configuration Management (SCM) practices for college submission.

![Smart Parking System](https://img.shields.io/badge/Smart%20Parking-System-00D4AA?style=for-the-badge)
![Next.js](https://img.shields.io/badge/Next.js-16-black?style=for-the-badge&logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=for-the-badge&logo=tailwindcss)

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Project Structure](#project-structure)
- [Installation & Setup](#installation--setup)
- [Git & Version Control Guide](#git--version-control-guide)
- [Branch Strategy](#branch-strategy)
- [Commit Message Guidelines](#commit-message-guidelines)
- [Common Git Errors & Solutions](#common-git-errors--solutions)
- [Viva Questions & Answers](#viva-questions--answers)
- [Screenshots](#screenshots)
- [Future Enhancements](#future-enhancements)
- [Author](#author)

---

## Project Overview

The **Smart Parking System** is a web-based application designed to manage parking facilities efficiently. It provides real-time monitoring of parking slots, booking management, analytics, and reporting features.

### Problem Statement

Traditional parking systems face challenges such as:
- Difficulty finding available parking spots
- Manual tracking leading to errors
- No real-time updates on slot availability
- Inefficient revenue tracking

### Solution

This system addresses these issues by providing:
- Real-time parking slot visualization
- Automated booking system
- Digital payment tracking
- Analytics and reporting dashboard

---

## Features

### Core Features
- **Real-time Slot Monitoring**: Visual grid showing all parking slots with status
- **Zone-based Organization**: Parking divided into zones (A, B, C, D)
- **Quick Booking**: Easy booking with vehicle and customer details
- **Multiple Vehicle Types**: Support for cars, bikes, and trucks
- **Dynamic Pricing**: Hourly and daily rates based on vehicle type

### Dashboard Features
- **Statistics Cards**: Total slots, available, occupied, reserved, maintenance
- **Revenue Tracking**: Daily revenue and vehicle count
- **Recent Activity**: Live feed of entry/exit events
- **Analytics Charts**: Occupancy trends and revenue graphs

### Technical Features
- **Responsive Design**: Works on desktop, tablet, and mobile
- **Dark Theme**: Professional dark mode UI
- **Real-time Updates**: Live status changes
- **Form Validation**: Input validation for bookings

---

## Technologies Used

| Technology | Purpose |
|------------|---------|
| Next.js 16 | React framework for production |
| React 19 | UI component library |
| TypeScript | Type-safe JavaScript |
| Tailwind CSS | Utility-first CSS framework |
| shadcn/ui | Accessible UI components |
| Recharts | Data visualization |
| Lucide Icons | Modern icon library |

---

## Project Structure

```
smart-parking-system/
├── app/
│   ├── globals.css          # Global styles and theme
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main dashboard page
├── components/
│   ├── parking/
│   │   ├── header.tsx       # Navigation header
│   │   ├── stats-cards.tsx  # Statistics cards
│   │   ├── parking-grid.tsx # Parking slot grid
│   │   ├── booking-form.tsx # Booking form dialog
│   │   ├── recent-activity.tsx # Activity feed
│   │   └── analytics-chart.tsx # Charts component
│   └── ui/                  # shadcn/ui components
├── lib/
│   ├── parking-data.ts      # Data models and utilities
│   └── utils.ts             # Helper functions
├── public/                  # Static assets
├── README.md               # Project documentation
├── package.json            # Dependencies
└── tailwind.config.ts      # Tailwind configuration
```

---

## Installation & Setup

### Prerequisites
- Node.js 18+ installed
- npm or pnpm package manager
- Git installed
- Code editor (VS Code recommended)

### Step-by-Step Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/smart-parking-system.git

# 2. Navigate to project directory
cd smart-parking-system

# 3. Install dependencies
npm install
# or
pnpm install

# 4. Start development server
npm run dev
# or
pnpm dev

# 5. Open in browser
# Navigate to http://localhost:3000
```

---

## Git & Version Control Guide

### What is Git?

Git is a **distributed version control system** that tracks changes in your code. It allows multiple developers to work on the same project without conflicts.

### Basic Git Concepts

| Concept | Description |
|---------|-------------|
| **Repository (Repo)** | A folder containing your project and its version history |
| **Commit** | A snapshot of your code at a specific point |
| **Branch** | A parallel version of your code |
| **Merge** | Combining changes from different branches |
| **Remote** | A repository stored on a server (like GitHub) |
| **Clone** | Copying a remote repository to your computer |
| **Push** | Uploading local changes to remote |
| **Pull** | Downloading remote changes to local |

### Step-by-Step Git Commands

#### 1. Initialize a New Repository

```bash
# Create project folder
mkdir smart-parking-system
cd smart-parking-system

# Initialize Git repository
git init

# This creates a hidden .git folder that stores version history
```

#### 2. Configure Git (First Time Only)

```bash
# Set your name
git config --global user.name "Your Name"

# Set your email
git config --global user.email "your.email@example.com"

# Verify configuration
git config --list
```

#### 3. Stage Files for Commit

```bash
# Check status of files
git status

# Add a specific file
git add filename.txt

# Add all files in current directory
git add .

# Add all files of a type
git add *.js
```

#### 4. Create a Commit

```bash
# Commit with a message
git commit -m "Initial commit: Add project structure"

# Commit with detailed message
git commit -m "feat: Add parking slot grid component

- Implemented visual grid for parking slots
- Added zone filtering functionality
- Included slot status indicators"
```

#### 5. View History

```bash
# View commit history
git log

# View condensed history
git log --oneline

# View history with graph
git log --oneline --graph --all
```

---

## Branch Strategy

### What are Branches?

Branches allow you to work on different features without affecting the main code. Think of them as parallel universes of your code.

### Branch Naming Convention

| Branch Type | Naming Pattern | Example |
|-------------|---------------|---------|
| Main | `main` or `master` | `main` |
| Feature | `feature/feature-name` | `feature/booking-form` |
| Bugfix | `bugfix/bug-description` | `bugfix/slot-display-error` |
| Hotfix | `hotfix/urgent-fix` | `hotfix/pricing-calculation` |

### Branch Commands

```bash
# View all branches
git branch

# Create a new branch
git branch feature/parking-grid

# Switch to a branch
git checkout feature/parking-grid

# Create and switch in one command
git checkout -b feature/analytics-chart

# Delete a branch (after merging)
git branch -d feature/parking-grid

# Delete unmerged branch (force)
git branch -D feature/parking-grid
```

### Simulating Team Collaboration

```bash
# Developer 1: Create feature branch
git checkout -b feature/booking-form
# Make changes...
git add .
git commit -m "feat: Add booking form component"

# Developer 2: Create another feature branch
git checkout main
git checkout -b feature/analytics
# Make changes...
git add .
git commit -m "feat: Add analytics dashboard"

# Merge Developer 1's work
git checkout main
git merge feature/booking-form

# Merge Developer 2's work
git merge feature/analytics
```

### Handling Merge Conflicts

When two branches modify the same file:

```bash
# Attempt to merge
git merge feature/analytics

# If conflict occurs, open the file and look for:
<<<<<<< HEAD
Your changes
=======
Other branch changes
>>>>>>> feature/analytics

# Edit the file to resolve conflict
# Then:
git add .
git commit -m "merge: Resolve conflict in parking-grid.tsx"
```

---

## Commit Message Guidelines

### Commit Message Format

```
<type>: <subject>

<body>

<footer>
```

### Commit Types

| Type | Description |
|------|-------------|
| `feat` | New feature |
| `fix` | Bug fix |
| `docs` | Documentation changes |
| `style` | Code formatting (no logic change) |
| `refactor` | Code restructuring |
| `test` | Adding tests |
| `chore` | Maintenance tasks |

### Good vs Bad Commits

❌ **Bad Commits:**
```bash
git commit -m "fixed stuff"
git commit -m "changes"
git commit -m "update"
git commit -m "asdfgh"
```

✅ **Good Commits:**
```bash
git commit -m "feat: Add parking slot grid with zone filtering"
git commit -m "fix: Correct pricing calculation for trucks"
git commit -m "docs: Update README with installation steps"
git commit -m "style: Format code with Prettier"
```

### Example Commit History for This Project

```bash
git commit -m "chore: Initialize Next.js project with TypeScript"
git commit -m "feat: Add project structure and dependencies"
git commit -m "feat: Create parking data models and utilities"
git commit -m "feat: Implement header component with navigation"
git commit -m "feat: Add statistics cards component"
git commit -m "feat: Create parking slot grid with zone tabs"
git commit -m "feat: Implement booking form with validation"
git commit -m "feat: Add recent activity feed component"
git commit -m "feat: Create analytics charts with Recharts"
git commit -m "feat: Build main dashboard page"
git commit -m "style: Apply dark theme and responsive design"
git commit -m "docs: Write comprehensive README documentation"
```

---

## Pushing to GitHub

### Step 1: Create GitHub Repository

1. Go to [github.com](https://github.com)
2. Click "New repository"
3. Name it `smart-parking-system`
4. **Don't** initialize with README (we already have one)
5. Click "Create repository"

### Step 2: Connect Local to Remote

```bash
# Add remote origin
git remote add origin https://github.com/yourusername/smart-parking-system.git

# Verify remote
git remote -v

# Push to GitHub
git push -u origin main

# For subsequent pushes
git push
```

### Step 3: Push All Branches

```bash
# Push a specific branch
git push origin feature/booking-form

# Push all branches
git push --all origin
```

---

## Common Git Errors & Solutions

### Error 1: "fatal: not a git repository"

**Cause:** You're not in a Git repository folder.

**Solution:**
```bash
# Initialize Git in current folder
git init

# Or navigate to correct folder
cd path/to/your/project
```

### Error 2: "error: failed to push some refs"

**Cause:** Remote has changes you don't have locally.

**Solution:**
```bash
# Pull remote changes first
git pull origin main

# Then push your changes
git push origin main
```

### Error 3: "CONFLICT (content): Merge conflict"

**Cause:** Same file edited in both branches.

**Solution:**
```bash
# Open the conflicting file
# Look for <<<<<<< and >>>>>>> markers
# Edit to resolve conflicts
# Save the file

git add .
git commit -m "merge: Resolve conflicts"
```

### Error 4: "fatal: refusing to merge unrelated histories"

**Cause:** Trying to merge two repos with no common history.

**Solution:**
```bash
git pull origin main --allow-unrelated-histories
```

### Error 5: "Permission denied (publickey)"

**Cause:** SSH key not set up.

**Solution:**
```bash
# Generate SSH key
ssh-keygen -t ed25519 -C "your.email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Add to GitHub Settings > SSH Keys
```

### Error 6: "Your branch is behind"

**Cause:** Others pushed changes you don't have.

**Solution:**
```bash
git pull origin main
```

---

## Viva Questions & Answers

### Basic SCM Questions

**Q1: What is Software Configuration Management?**
> SCM is the process of systematically managing, organizing, and controlling changes in software development. It involves version control, change tracking, and maintaining consistency across the project.

**Q2: What is version control?**
> Version control is a system that records changes to files over time, allowing you to recall specific versions later. It enables collaboration, tracks history, and helps recover from mistakes.

**Q3: What is Git?**
> Git is a distributed version control system created by Linus Torvalds in 2005. It tracks changes in source code, supports branching and merging, and allows multiple developers to collaborate.

**Q4: What is the difference between Git and GitHub?**
> Git is a version control software that runs locally. GitHub is a cloud-based hosting service for Git repositories that adds features like pull requests, issues, and collaboration tools.

**Q5: What is a repository?**
> A repository (repo) is a storage location for your project that contains all files, folders, and the complete version history tracked by Git.

### Git Command Questions

**Q6: Explain the command `git init`.**
> `git init` initializes a new Git repository in the current directory. It creates a hidden `.git` folder that stores all version control information.

**Q7: What does `git add .` do?**
> `git add .` stages all modified and new files in the current directory for the next commit. The dot (.) means "everything in current folder."

**Q8: What is the difference between `git add` and `git commit`?**
> `git add` stages changes (prepares them for commit), while `git commit` creates a permanent snapshot of staged changes with a message describing what was done.

**Q9: Explain branching in Git.**
> Branching creates a parallel version of the code. It allows developers to work on features independently without affecting the main code. Branches can be merged back when complete.

**Q10: What is `git merge`?**
> `git merge` combines changes from one branch into another. It integrates the work done in separate branches into a single branch.

**Q11: What is a merge conflict?**
> A merge conflict occurs when Git cannot automatically combine changes because the same part of a file was modified differently in both branches. It requires manual resolution.

**Q12: What is `git push` and `git pull`?**
> `git push` uploads local commits to a remote repository (like GitHub). `git pull` downloads remote changes to your local repository and merges them.

### Project-Specific Questions

**Q13: Explain your project structure.**
> The project follows a modular structure with:
> - `app/` - Next.js pages and layouts
> - `components/parking/` - Feature-specific components
> - `lib/` - Utilities and data models
> - `components/ui/` - Reusable UI components

**Q14: What technologies did you use?**
> - Next.js 16 for the framework
> - React 19 for UI components
> - TypeScript for type safety
> - Tailwind CSS for styling
> - Recharts for data visualization

**Q15: How did you implement version control in this project?**
> I used Git with a feature branch strategy. Each major feature (header, parking grid, booking form) was developed in separate branches, then merged into main after completion.

**Q16: What is the branching strategy you followed?**
> I used feature branching:
> - `main` - stable production code
> - `feature/*` - new features
> - Each feature was developed, tested, and merged via pull requests

**Q17: How do you handle code reviews?**
> Through pull requests on GitHub. Team members review code, suggest changes, and approve before merging. This ensures code quality and knowledge sharing.

### Advanced Questions

**Q18: What is CI/CD?**
> Continuous Integration (CI) automatically builds and tests code when changes are pushed. Continuous Deployment (CD) automatically deploys tested code to production. Together, they enable rapid, reliable software delivery.

**Q19: What is .gitignore?**
> `.gitignore` is a file that tells Git which files or folders to ignore and not track. Common entries include `node_modules/`, `.env`, and build outputs.

**Q20: Explain the Git workflow.**
> 1. Clone or pull latest code
> 2. Create feature branch
> 3. Make changes and commit frequently
> 4. Push branch to remote
> 5. Create pull request
> 6. Code review and approval
> 7. Merge to main branch
> 8. Delete feature branch

---

## Screenshots

### Dashboard View
The main dashboard shows statistics, parking grid, and recent activity.

### Parking Grid
Visual representation of all parking slots with status indicators.

### Booking Form
Modal dialog for creating new parking bookings.

### Analytics
Charts showing occupancy trends and revenue data.

---

## Future Enhancements

- [ ] User authentication system
- [ ] Payment gateway integration
- [ ] Mobile app version
- [ ] QR code-based entry/exit
- [ ] Email/SMS notifications
- [ ] Database integration (MongoDB/PostgreSQL)
- [ ] Admin panel for settings
- [ ] Multi-location support

---

## Author

**Your Name**
- Roll Number: [Your Roll Number]
- Course: [Your Course Name]
- College: [Your College Name]
- Email: [your.email@example.com]
- GitHub: [github.com/yourusername](https://github.com/yourusername)

---

## License

This project is created for educational purposes as part of the Software Configuration Management course.

---

*Built with ❤️ for SCM Project Submission*
