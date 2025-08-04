# Mood Tracker Web App

This project is a simple mood‑tracking web application built with **Next.js** (a React framework).  It allows users to log their mood along with an optional note, review past entries, and visualize trends over time using a chart.  It is designed to be lightweight, easy to deploy and maintain, and serves as a starting point for more sophisticated wellness applications.

## Features

* **Record your mood** – Pick a mood from a predefined list and optionally write a short note.  Each entry is timestamped automatically.
* **Persistent storage** – Entries are persisted in the browser’s local storage so they remain available across sessions.  This makes the app fully functional without requiring a backend.
* **History view** – See a list of all previous mood entries ordered by time, with the ability to remove individual entries.
* **Mood trend chart** – A simple line chart displays how your mood changes over time.  This uses [Chart.js](https://www.chartjs.org/) via the `react-chartjs-2` wrapper.

## Project Structure

```
mood-tracker/
├── components/
│   ├── MoodChart.js        # Chart component showing mood over time
│   ├── MoodForm.js         # Form to create a new mood entry
│   └── MoodList.js         # List of recorded mood entries
├── pages/
│   ├── _app.js             # Custom App component applying global styles
│   └── index.js            # Main page rendering the form, chart and list
├── styles/
│   └── globals.css         # Global CSS styles
├── package.json            # NPM metadata and script definitions
├── next.config.js          # Next.js configuration (kept minimal)
└── README.md               # Project documentation (this file)
```

### Components

* **MoodForm** – Renders a dropdown list of moods and a text area for notes.  When the form is submitted, the entry is passed up to the main page for storage.
* **MoodList** – Displays an ordered list of all mood entries.  Each entry shows the date/time, mood and note, with a delete button to remove the entry from local storage.
* **MoodChart** – Uses `react-chartjs-2` and Chart.js to draw a line chart.  It aggregates mood entries by day and converts the mood to a numeric score for plotting.  You can customize the scoring scheme to suit your needs.

## Data Storage Strategy

This demo persists data in **localStorage**.  Local storage is sufficient for a personal diary application and means the app requires no backend to run.  However, it also means data stays on a single device.  To make your data available everywhere or share across multiple users, you could replace local storage with a database and API.  For example:

* **Vercel Postgres or Serverless Functions** – Next.js allows you to define API routes under `pages/api`.  You could connect these API routes to a database such as [Vercel Postgres](https://vercel.com/docs/storage/vercel-postgres) or another cloud database.  Entries would be created and fetched via `fetch` from the front end.
* **Supabase** – A hosted Postgres instance with built‑in authentication and real‑time capabilities.  Replace the local storage logic with calls to Supabase’s REST API.

In this repository we keep things simple, but the architecture deliberately separates the UI (components) from the data logic so you can swap out the persistence layer later.

## Running Locally

1. **Install dependencies**:

   ```bash
   cd mood-tracker
   npm install
   ```

2. **Start the development server**:

   ```bash
   npm run dev
   ```

   This will launch the app at [http://localhost:3000](http://localhost:3000).  You can edit files under the `pages` or `components` directories and the browser will reload automatically.

3. **Build for production**:

   ```bash
   npm run build
   npm start
   ```

   The build command prepares a production‑optimized bundle in the `.next` directory.  Starting the server will serve the compiled app.

## Deploying to Vercel

Vercel is the easiest way to deploy a Next.js application, because it natively supports Next’s hybrid static and serverless rendering model.  There are two common ways to deploy:

### 1. Deploy via Git repository

1. Commit your project to a Git provider such as GitHub, GitLab or Bitbucket.  Include all files except the `node_modules` directory.  A typical `.gitignore` will exclude that automatically.
2. Sign in to [Vercel](https://vercel.com) and click **Import Project**.  Choose your repository and follow the prompts.  Vercel detects that this is a Next.js project and automatically configures the build settings.
3. Once imported, every push to your `main` branch will trigger a new deployment.  Vercel provides a `.vercel.app` URL where your app is live.  You can add a custom domain in the Vercel dashboard.

### 2. Deploy with the Vercel CLI

If you prefer to deploy from the command line:

1. Install the [Vercel CLI](https://vercel.com/docs/cli) globally:

   ```bash
   npm install -g vercel
   ```

2. From within the project directory, run:

   ```bash
   vercel
   ```

   The CLI will ask a few questions (project name, root directory, etc.).  It automatically configures your project and performs the first deployment.  Future deployments can be triggered with `vercel --prod`.

3. To connect your local project to an existing Vercel dashboard project, run:

   ```bash
   vercel link
   ```

### Environment Variables

If you later add a backend or external services, you can add environment variables in the Vercel dashboard under **Settings → Environment Variables**.  Next.js automatically exposes variables prefixed with `NEXT_PUBLIC_` to the browser at build time.

## Suggested Improvements

* **User authentication** – Integrate a sign‑up/sign‑in flow (for example with [NextAuth.js](https://next-auth.js.org/)) so that each user’s moods are stored separately.
* **Database storage** – Swap local storage for a database.  Supabase, Vercel Postgres, Planetscale or Firebase can provide persistent storage across devices.
* **Additional metrics** – You could record energy level, sleep quality, or stress level alongside mood and build more comprehensive wellness charts.
* **Reminders and notifications** – Prompt the user at set times (e.g. via push notifications) to log their mood.

## License

This project is provided for educational purposes and does not claim to be a medically valid tool.  You are free to modify and extend it under the MIT license.