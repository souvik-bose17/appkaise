# AppKaise

AppKaise shows how India's everyday apps work, using flowcharts you can click. A second view breaks down each app for product managers.

**[Open AppKaise](https://souvik-bose17.github.io/appkaise/)** · [Zomato flowchart](https://souvik-bose17.github.io/appkaise/#zomato) · [Zomato product teardown](https://souvik-bose17.github.io/appkaise/#zomato-pm)

![Zomato flowchart, with one column each for the customer, Zomato, the restaurant and the rider](screenshot-flowchart.png)

## Why it exists

People use these apps every day without seeing what happens after they tap. When a payment sticks or an order goes missing, they don't know who to ask. AppKaise shows each step, who does it, and what to do when it fails.

## Two views of every app

| For everyone | For product managers |
|---|---|
| A clickable flowchart, with one column for each person or system involved | Who uses it, why, and how it makes money |
| Switch between "When it works" and "When it fails" | One main success measure and what moves it |
| Help for common problems | Three pain points, each with a cause, a fix, a trade-off and a test |
| Safety tips and simple word meanings | Priority scores you can change, and a practice question |

![Three Zomato pain points, each linked to a fix and a way to measure it](screenshot-teardown.png)

## Apps covered

WhatsApp, YouTube, PhonePe, YONO SBI, Zepto, Zomato, Where is my Train, IRCTC and DigiLocker. That is 9 apps and 128 flowchart steps. The site lists the apps planned next.

## Tour and chatbot

New visitors get a one-minute tour. A chatbot answers questions in English or Hinglish. It follows written rules and is not an AI model. For a failed UPI payment, it works out the refund date from RBI's rule and links to [PayResolve](https://github.com/souvik-bose17/payresolve).

## Where the information comes from

- Source links on the site show where a claim comes from. Some are news or analysis pages, not company statements.
- "Our explanation" marks steps that were worked out without a source. The real systems may differ.
- The fixes are proposals, and the starting priority scores are estimates.
- The project has not been tested with users yet, so there are no results to report.

## How it's built

Plain HTML, CSS and JavaScript on GitHub Pages. There is nothing to install: download the files and open `index.html`.

| File | What it holds |
|---|---|
| `index.html` | Page layout and styles |
| `app.js` | Flowcharts, search and the two views |
| `data1.js`, `data2.js`, `data3.js` | Content and sources for each app |
| `helper.js`, `site.js` | Tour and chat window |
| `brain.js`, `info.js` | Chatbot rules and app facts |

## About

A portfolio project by Souvik Bose. AppKaise is independent and isn't affiliated with any app, company or government body shown. Product names belong to their owners.
