# This project extends the reusable UI Component Library built with React, TypeScript, Styled-Components, and Storybook.

Assignment 13 adds automated code quality checks, Husky pre-commit validation, and a GitHub Actions CI pipeline.

## Available Scripts

# npm start

Runs the app in development mode.
Open http://localhost:3000 in your browser.

# npm run storybook

Runs Storybook to preview UI components in isolation.
Open http://localhost:6006

# npm test

Runs unit tests for all reusable UI components.

# npm run build

Creates a production build inside the /build folder.

# npm run lint

Runs ESLint code-quality checks.

# npm run prettier:check

Checks formatting using Prettier.

# npm run prettier:write

Automatically formats source files.

---

## Run the Application on http://127.0.0.1:8018/

# Docker (Production Build)

# Build Docker Image

docker build -t popoola_akintayo_coding_assignment13 .

# Run Docker Container

docker run -d -p 8018:80 popoola_akintayo_coding_assignment13

# Open App

http://localhost:8018

http://127.0.0.1:8018

## Components Included

# Category | # Components

Forms → Button, Label, Text Input, Dropdown, Radio Button
Media → Image, Hero Banner, Card
Tables → Table, TableHeader, TableRow, TableCell, TableFooter

## Code Quality & Automation (Assignment 13 Requirements)

# Husky Pre-Commit Checks

Every commit triggers:

npm run lint

npm run prettier:check

npm test -- --watchAll=false

If any step fails, the commit is blocked.

# GitHub Actions CI Workflow

GitHub Actions runs the same checks on every push or pull request.

It performs:

Dependency installation

ESLint

Prettier check

Tests

Production build

If any step fails → workflow fails.

## Required Naming Conventions

# Docker Working Directory

popoola_akintayo_ui_garden_build_checks

# Docker Image/Container Name

popoola_akintayo_coding_assignment13
