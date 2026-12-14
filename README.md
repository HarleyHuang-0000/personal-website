# Personal Website

A website that provides a simple introduction to my personal profile.

## Project Overview

This project is a personal website created to introduce my background, skills, learning experiences, and projects.

The website uses HTML, CSS, and JavaScript, with a responsive layout to support both desktop and mobile devices.

## Website Features

- Personal introduction and contact information
- Skills presented using skill tags
- Learning and experience timeline
- Project portfolio
- Responsive web design
- Smooth scrolling and hover effects
- Navigation highlighting and section animations

## Git and GitHub Practice

During this project, I practiced using Git and GitHub to manage source code and collaborate through branches and Pull Requests.

### 1. Feature Branch and Pull Request

Created the `feature/navbar-active` branch to improve the navigation bar's active section tracking.

After testing the changes, I created a Pull Request and merged it into `main`.

### 2. Git Revert

I used `git revert` to undo the changes introduced by commit `24529fd`.

This allowed me to reverse a previous commit while preserving the project history, rather than deleting the commit history with `git reset`.

### 3. A/B Testing

I created two separate branches to compare different designs for the skills section.

| Version | Branch | Design |
|---|---|---|
| A | `experiment/skills-tags` | Skill tag cloud |
| B | `experiment/skills-progress` | Skill progress bars |

**Version A – Skill Tag Cloud**

- Displays skills using simple tags.
- Provides a clean and easy-to-read layout.
- Avoids implying that skill levels are objectively measured.

**Version B – Skill Progress Bars**

- Displays skills using horizontal progress bars.
- Provides a visual representation of learning status.
- May give readers the impression that the bar lengths represent measured ability levels.

**Final Decision**

I chose Version A and merged it into `main`.

The tag cloud presents the skills clearly without suggesting that the visual lengths represent objective skill scores. Version B was kept as an unmerged Pull Request for comparison.

The Pull Request for Version B was kept open and was not merged.

## Technologies Used

- HTML
- CSS
- JavaScript
- Git
- GitHub

## Deployment

The website is deployed using GitHub Pages.

Website URL: https://harleyhuang-0000.github.io/personal-website/