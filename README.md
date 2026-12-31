# LeadPulse

A demo dashboard for finding local businesses that need help online. Pick a type of business and a city, see what each one is missing, and line up the first message.

![LeadPulse showing scored leads with a drafted message](docs/screenshot.png)

**This is a demo.** The businesses are made up, their contact details use numbers and domains reserved for examples, and no messages are sent.

- Scores each lead from its gaps: website, AI assistant and social media
- Drafts a message from what that business is missing
- Works through an outreach queue with daily limits, spacing, and pause and resume
- Exports leads to CSV

Built with Next.js, TypeScript and Tailwind CSS. Tested with Vitest.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000/leadpulse.

Run the checks with `npm test`, `npm run lint` and `npm run typecheck`.

`npm run build` creates a static site in `out/`, made to be served from `/leadpulse`.

## Where things are

| Path | What it does |
| --- | --- |
| `app/lib/leadGenerator.ts` | Makes the sample leads. A real data source would replace this. |
| `app/lib/gapDetector.ts` | Finds the gaps and drafts the message |
| `app/lib/outreach.ts` | Decides what the queue does next |
| `app/hooks/useOutreachEngine.ts` | Runs the queue on a timer |

## Author

Lou Carter: [GitHub](https://github.com/Babyhacker36), [louiscarterjr.com](https://louiscarterjr.com)
