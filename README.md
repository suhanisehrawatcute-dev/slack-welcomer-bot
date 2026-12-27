# Slack Welcomer Bot (Fernando the Seventy-Eighth)

## What This Project Is
A custom Slack welcomer bot built for Hack Club Advent Day 4 that greets new members joining `#friendos` and includes interactive extra features.

## What It Does
Automatically welcomes anyone who joins `#friendos` with a personalized mention.
Automatically adds a 👋 (`:wave:`) reaction to its own welcome message using `client.reactions.add()`.
Listens for messages containing `hello fernando` using `app.message()` and replies!!
 Responds to `/fernando` with a personalized hype message.

## Live Demo
Join and test the bot in Slack: C0CU5GK9LTT

## Tech Stack
- TypeScript & Node.js
- Slack Bolt for JavaScript (`@slack/bolt`)
- Hosted 24/7 on Hack Club Nest
