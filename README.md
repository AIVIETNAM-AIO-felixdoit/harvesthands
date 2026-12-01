# HarvestHands 🍂 — Help the helpers

**HarvestHands gives local nonprofits one simple place to share urgent needs, fill volunteer shifts, and thank every supporter.**

## Inspiration
Every Thanksgiving we stop to say thank you, but the people who make giving possible, our local nonprofits, are stretched thin. Donations are tracked in spreadsheets, volunteer shifts in group chats, and thank-you notes get written by hand late at night. Needs go unseen, and helpers don't know where to show up.

## What it does
- **Needs board**: nonprofits post what they need (canned food, coats, blankets, funds) with a goal, a deadline, an urgency level and a live progress bar. You can filter by category, search, and sort by urgency, deadline or progress.
- **Two-click pledges**: pick an amount and see "78% → 83%" before you confirm. The bar fills right away (with confetti 🎉).
- **Volunteer shifts**: a 7-day calendar showing open shifts and the spots left, with one-click sign-up.
- **Post a need**: a form for nonprofit staff with a live preview card. Publishing puts the need on the board immediately.
- **Thank-You Studio**: pick a recent supporter, choose a message template and a theme, then download a personal thank-you card as a PNG.
- **Impact dashboard**: meals funded, volunteer hours, supporters, weekly giving and progress by category, plus a one-click CSV export for grant reports.

## How we built it
Plain HTML, CSS and JavaScript, with no framework, no backend and no account. Data is saved in the browser with `localStorage`, so the app works offline and costs a nonprofit nothing to run. Thank-you cards are drawn with the Canvas API and the charts are hand-built SVG.

## Challenges
Keeping it simple enough that a volunteer coordinator with no tech background can use it in under a minute, while still feeling polished.

## What's next
Shared online storage so a whole team sees the same board, SMS shift reminders, and QR codes that let a food pantry put its needs board on a flyer.

## Run it
Open `index.html` in any browser, or deploy the folder to GitHub Pages or Netlify.

Demo video: `HarvestHands_demo.mp4` (2:01)
