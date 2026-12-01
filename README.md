<div align="center">

<img src="docs/images/00_thumbnail.jpg" alt="HarvestHands: Helping the helpers, one thank you at a time" width="100%">

# HarvestHands

**One simple place for local nonprofits to share urgent needs, fill volunteer shifts, and thank every supporter.**

[![Live Demo](https://img.shields.io/badge/Live_Demo-Open_App-c2410c?style=for-the-badge&logo=googlechrome&logoColor=white)](https://aivietnam-aio-felixdoit.github.io/harvesthands/)
[![Devpost](https://img.shields.io/badge/Devpost-Submission-003E54?style=for-the-badge&logo=devpost&logoColor=white)](https://devpost.com/software/harvesthands)
[![Video](https://img.shields.io/badge/YouTube-Watch_Demo-FF0000?style=for-the-badge&logo=youtube&logoColor=white)](https://youtu.be/9UjLz-XrtDo)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![GitHub Pages](https://img.shields.io/badge/Hosted_on-GitHub_Pages-222222?style=flat-square&logo=githubpages&logoColor=white)
![No backend](https://img.shields.io/badge/backend-none-4d7c0f?style=flat-square)
![Works offline](https://img.shields.io/badge/works-offline-4d7c0f?style=flat-square)
![Cost](https://img.shields.io/badge/cost_to_run-%240-4d7c0f?style=flat-square)

*Built for the Thanksgiving Thank-You Hackathon*

</div>

---

<div align="center">
  <img src="docs/images/demo.gif" alt="Pledging to a need on HarvestHands" width="90%">
  <br><sub>Pledging takes two clicks: see your impact before you confirm, then watch the bar fill.</sub>
</div>

## The problem

Every Thanksgiving we stop to say thank you, but the people who make giving possible, our local nonprofits, are stretched thin.

- **Donations live in spreadsheets**, so nobody knows what's still missing.
- **Volunteer shifts live in group chats**, so helpers don't know where to show up.
- **Thank-you notes are written by hand**, late at night, or never.

HarvestHands brings all three into one place that any nonprofit can use for free.

## Features

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/02_needs.jpg" alt="Needs board"><br>
      <b>Live needs board</b><br>
      Every need has a goal, a deadline, an urgency level and a live progress bar. Filter by category, search, or sort by what's most urgent.
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/03_pledge.jpg" alt="Two-click pledge"><br>
      <b>Two-click pledges</b><br>
      Pick an amount and see <code>78% → 83%</code> before you confirm. The bar fills instantly, with autumn-leaf confetti.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/04_booked.jpg" alt="Volunteer shifts"><br>
      <b>Volunteer shifts</b><br>
      A 7-day calendar showing every open shift and how many spots are left. Sign up in seconds.
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/05_post.jpg" alt="Post a need"><br>
      <b>Post a need in under a minute</b><br>
      Nonprofit staff fill in one form and a live preview shows exactly what donors will see.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/images/06_thanks2.jpg" alt="Thank-You Studio"><br>
      <b>Thank-You Studio</b><br>
      Pick a supporter, a message and a theme, then download a personal thank-you card as a PNG.
    </td>
    <td width="50%" valign="top">
      <img src="docs/images/07_impact.jpg" alt="Impact dashboard"><br>
      <b>Impact dashboard</b><br>
      Meals funded, volunteer hours, supporters and progress by category, with a one-click CSV export for grant reports.
    </td>
  </tr>
</table>

## How it works

```
 Nonprofit posts a need  ──►  Neighbors pledge or sign up for a shift  ──►  Nonprofit sends a thank-you card
                                                │
                                                ▼
                               Impact dashboard + CSV for grant reports
```

## Tech

| | |
|---|---|
| **Frontend** | Plain HTML, CSS and JavaScript, with no framework and no build step |
| **Data** | `localStorage`: no server and no account, and it works offline |
| **Thank-you cards** | Canvas API, exported as PNG |
| **Charts** | Hand-built SVG with animations and hover tooltips |
| **Routing** | A small hash-based router (`#needs`, `#volunteer`, …) |
| **Hosting** | GitHub Pages, free |

## Run it locally

```bash
git clone https://github.com/AIVIETNAM-AIO-felixdoit/harvesthands.git
cd harvesthands
# just open index.html in your browser, or serve it:
npx serve .
```

To reset the demo data, open the browser console and run `HarvestHands.reset()`.

## Project structure

```
harvesthands/
├── index.html      # all six screens + modals
├── styles.css      # autumn theme, responsive layout
├── app.js          # state, router, pledges, shifts, card studio, charts
└── docs/images/    # screenshots for this README
```

## What's next

- [ ] Shared online storage so a whole nonprofit team sees the same live board
- [ ] SMS and email reminders for volunteer shifts
- [ ] Printable QR codes linking to a nonprofit's needs board
- [ ] Automatic thank-you emails when a pledge is completed
- [ ] Multi-language support

## Links

- **Live demo:** https://aivietnam-aio-felixdoit.github.io/harvesthands/
- **Devpost submission:** https://devpost.com/software/harvesthands
- **Demo video:** https://youtu.be/9UjLz-XrtDo

<div align="center"><sub>Made with care for the people who help everyone.</sub></div>
