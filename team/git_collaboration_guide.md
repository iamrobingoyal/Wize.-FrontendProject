# Team Git Collaboration Guide

This guide is designed for **Robin, Somesh, and Suryansh** to coordinate code contributions on this repository. Follow these commands to work on separate branches from your respective computers and merge changes safely.

---

## Phase 1: Repository Initialization (Run Once on Main Computer)

If you haven't initialized Git or linked it to GitHub, one of you should run these commands at the root of the project:

```bash
# 1. Initialize local Git repository
git init

# 2. Add all files to staging
git add .

# 3. Create initial commit
git commit -m "Initial commit - Wize codebase"

# 4. Rename default branch to main
git branch -M main

# 5. Link local repository to your remote GitHub repository
git remote add origin <YOUR_GITHUB_REPOSITORY_URL>

# 6. Push code to main branch on GitHub
git push -u origin main
```

---

## Phase 2: Teammate Setup (Run on Somesh & Suryansh's Computers)

To clone the repository onto your computers and start working:

```bash
# 1. Clone the project code
git clone <YOUR_GITHUB_REPOSITORY_URL>

# 2. Navigate into the project folder
cd "Wize. Frontend Project"

# 3. Install packages
npm install
```

---

## Phase 3: Daily Workspace Workflow (Create Branches & Push)

To avoid overriding each other's code, **NEVER** push code directly to `main`. Always work on your own branch!

### 1. Before You Code (Pull Latest Changes)
Always make sure your local repository is up to date:
```bash
git checkout main
git pull origin main
```

### 2. Create a Feature Branch
Create a new branch named after you and the feature you are building:
```bash
# Example for Robin:
git checkout -b robin/auth-system

# Example for Somesh:
git checkout -b somesh/payment-simulator

# Example for Suryansh:
git checkout -b suryansh/safety-habits
```

### 3. Make Changes and Save (Commit)
Edit code in VS Code/IDE, then save your changes:
```bash
# Check what files you changed
git status

# Stage the modified files
git add .

# Commit changes with a descriptive message
git commit -m "Implement controlled login forms with validation"
```

### 4. Push Branch to GitHub
Push your branch to GitHub so your teammates can see it:
```bash
# Example for Robin:
git push -u origin robin/auth-system

# Example for subsequent pushes on the same branch:
git push
```

---

## Phase 4: Merging & Updating Branches

Once your feature works, you need to merge it into `main` and pull updates from your teammates.

### 1. Merge Feature into Main
1. Go to your GitHub repository in the browser.
2. Click **Compare & Pull Request** for your branch.
3. Review changes and click **Create Pull Request**.
4. Once reviewed by the team, click **Merge Pull Request**.

### 2. Keep Your Feature Branch in Sync with Main
If Somesh merged code into `main` and Suryansh wants to get Somesh's changes into his active branch:
```bash
# 1. Switch to main and pull latest changes
git checkout main
git pull origin main

# 2. Switch back to your feature branch
git checkout suryansh/safety-habits

# 3. Merge main changes into your active branch
git merge main
```
If there are **Merge Conflicts**, VS Code will highlight the conflicting lines. Choose which lines to keep, save the file, and commit the resolution:
```bash
git add .
git commit -m "Resolve merge conflicts with main"
git push
```
