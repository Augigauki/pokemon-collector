# Project context

## Purpose

The app displays a random Pokemon, it's name, ID and types, and allows the user to save it to their collection. Data is stored in localhost for now, with persistence across refresh/restart.

## Tech stack

- NextJS 15 using App Router
- React 19
- Typescript

## Architecture

- All non-route folders are wrapped in parantheses so they don't avvidentally get exposed as routes

## Code standards

- Use Typescript, and avoid using `any` type as much as possible
- Prefer Server Components over Client Components
- Always include error boundaries and graceful error handling where applicable
