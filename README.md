# Impostor

A social deduction word game for the browser, in Portuguese. Every player gets a secret word, but the impostor gets a slightly different one. Everyone gives a hint, then the group votes on who the impostor is.

**Play it:** [impostor-palavras.vercel.app](https://impostor-palavras.vercel.app)

## Features

- Online rooms joined with a 4-character code, so each player can use their own phone
- Choice of word category, number of players and number of impostors
- Virtual players to fill a room
- Voting with a results screen that reveals the words and the impostors

## Built with

- **Frontend:** HTML, CSS and JavaScript in a single page
- **API:** Node.js serverless functions on Vercel
- **Storage:** Supabase (PostgreSQL), with each room saved as JSON

## Structure

```text
public/index.html    # game interface
api/words.js         # word pairs by category
api/room.js          # create, join and update rooms
api/keepalive.js     # daily query that keeps the free database awake
IMPOSTOR-GAME.sql    # rooms table and trigger
vercel.json
```

## Run it locally

1. Create a project in Supabase and run [IMPOSTOR-GAME.sql](IMPOSTOR-GAME.sql) in the SQL Editor.
2. Set these environment variables, locally and in Vercel:
   - `SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` (secret: server side only, never commit it)
3. Start it with the Vercel CLI:

```bash
vercel dev
```

Then open http://localhost:3000.

## License

MIT
