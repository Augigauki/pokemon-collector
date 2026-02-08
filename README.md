# Pokemon Collector

A simple app where you can explore all Pokémon, and add the ones you like to your (local) collection.

## Developing/running the app

Clone the repo:

```bash
git clone git@github.com:Augigauki/pokemon-collector.git
```

`cd` into the folder, then install packages

```bash
npm install
```

For developing, run the development server:

```bash
npm run dev
```

For testing the build version, first build the application:

```bash
npm run build
```

Then run it:

```bash
npm run start
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see some Pokémon!

### More context for developing?

I have written some `instructions.md` files in various places in the app, giving more context and guidelines for working in different areas of the repo/application. They are inspired by files like `AGENTS.md` and `CLAUDE.md`, and can probably easily be renamed to whatever your Coding Agent reads if you want your AI friend to understand the project better.

## About the app

This is a simple, small project exploring the `PokeAPI`. The app fetches a random Pokémon, with a 1% chance for a shiny Pokémon! When a Pokémon has been selected, it can be saved to a collection. The collection is stored in LocalStorage, and persists in the browser across refreshes and restarts of the application.
