# JEE Main 2027 — Chapter-wise Checklist

Interactive chapter-wise revision checklist for **JEE Main 2027** covering all **87 chapters** across **Physics (32)**, **Chemistry (26)**, and **Mathematics (29)** with **Theory**, **PYQ's**, and **Revise** checkboxes, username/password accounts, and persistent **Neon PostgreSQL** storage.

Developed by **Shrivatsan Anandraj**.

## Features
- **Chapter-wise Checklist Only**: Clean numbered chapters for Physics (32), Chemistry (26), and Mathematics (29) with class badges and weightages.
- **Top Navigation Bar**: Switch between Overview, Physics, Chemistry, and Mathematics without scrolling across subjects.
- **3-Stage Checklist per Chapter**: Track `Theory`, `PYQ's`, and `Revise` horizontally for every chapter.
- **User Accounts & Permanent Sync**: Log in or create an account with a username and password; your progress is stored per-user in **Neon PostgreSQL** and stays visible every time you open the site.

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file with your Neon PostgreSQL URL:
   ```env
   DATABASE_URL=postgresql://user:password@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
   PORT=3000
   ```

3. Start the server:
   ```bash
   npm start
   ```
