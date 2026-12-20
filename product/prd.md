# PRD: AppKaise

**Owner:** Souvik Bose · **Status:** first version live · **Last updated:** 20 December 2026

## Problem

People use WhatsApp, PhonePe, Zomato and IRCTC every day without seeing what happens after they tap. When something fails, they don't know which part failed or who can fix it.

People learning product management have a related problem. Teardowns are often long articles. They are hard to compare, and they rarely let the reader practise.

## Goal

Anyone can understand how an everyday app works in about five minutes, and a learner can go one level deeper in the same place.

## Who it is for

| Person | What they want | What AppKaise gives them |
|---|---|---|
| **Everyday user** (main user) | "What just happened, and what do I do now?" | A flowchart and a fix for each problem |
| PM learner | "How do I think about a product like this?" | Goals, pain points, priorities and practice |
| Interviewer or recruiter | "How does this person think?" | The reasoning, trade-offs and sources |

## What it does

1. Groups apps by what people use them for.
2. Shows each app as a clickable flowchart, with one column for each person or system.
3. Switches between "When it works" and "When it fails".
4. Offers a second view for product managers.
5. Sends payment problems to [PayResolve](https://github.com/souvik-bose17/payresolve), which works out the refund date.

## Requirements

| ID | Requirement | Priority | Status |
|---|---|---|---|
| R1 | Explain each app as steps, showing who does each one | Must | Done, 9 apps and 128 steps |
| R2 | Mark problem steps and say what the user can do | Must | Done |
| R3 | Use plain words and explain any special term | Must | Done |
| R4 | Link claims to a source, and label our own explanations | Must | Done |
| R5 | Give each app three pain points, each with a fix, a trade-off and a test | Must | Done, 27 pain points |
| R6 | Let readers change the priority scores | Should | Done |
| R7 | Let readers practise and check their own answer | Should | Done |
| R8 | Work on a phone | Must | Done, checked at 360 pixels wide |
| R9 | Explain the site to a first-time visitor | Should | Done, tour and chatbot |

## Not included

Apps' private data, live prices or order tracking, accounts, and anything that suggests a link with the companies shown. IT and gaming apps were left out to keep the focus on everyday life.

## What we are assuming

| Assumption | How to check it |
|---|---|
| A flowchart is easier to follow than an article | Ask two people to explain Zomato after five minutes on the site |
| One site can serve both groups | See whether everyday users ever get lost in the PM view |
| Nine apps are enough to be useful | Ask which app people looked for first |
