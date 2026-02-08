# Actions

Server actions and other code meant to only run on the server. Most typically data fetching, but also POST requests and so on if the app evolves (hehe) to a databse-powered app with user-login and cross-device synchronized Pokémon collections.

## Common patterns

- Fetch data using the built in `fetch` function. Always throw errors in async fetcher functions, for better debugging. Ensure proper error handling wherever the functions are consumed for good UX.
- Organize data-fetching functions for the same kind of data in one file. For instance, there are three functions that perform GET operations against the `pokeapi` API in this project, and they are all exported from the `getPokemon.ts` file.
- Always use env-variables for non-open APIs, especially if they require a secret to authorize against.

## Simulate errors

If you need to simulate errors from the API when developing, one easy way is to add a number like `500` to the ID submitted to the `getPokemonById()` call at line 43 in `getPokemon.ts`: `return getPokemonById(randomId+500)`.
