# JEE Main 2027 — Important Chapters & Topics Checklist

Interactive topic-wise revision checklist for **JEE Main 2027** covering all **87 chapters** and **326 topics** across **Physics (119)**, **Chemistry (142)**, and **Mathematics (65)** with **Theory**, **PYQ's**, and **Revise** checkboxes, access code gate (`2027`), and persistent **Neon PostgreSQL** storage.

## Features
- **Top Navigation Bar**: Switch between Overview, Physics, Chemistry, and Mathematics without scrolling across subjects.
- **3-Stage Checklist per Topic**: Track `Theory`, `PYQ's`, and `Revise` horizontally for every numbered topic.
- **Flexible Views & Filters**: Toggle between **By Chapter** and **By Number (1–N)**, search topics/chapters, and filter by `All`, `Pending`, `Completed`, `Class XI`, or `Class XII`.
- **Access Code Protection**: Prompts for code `2027` on open.
- **Persistent Storage**: Syncs automatically to **Neon PostgreSQL** when `DATABASE_URL` is configured (with automatic local fallback when running without a database URL).

## Setup & Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and add your Neon PostgreSQL URL:
   ```env
   DATABASE_URL=postgresql://user:password@ep-xxxx.region.aws.neon.tech/neondb?sslmode=require
   PORT=3000
   ACCESS_CODE=2027
   ```

3. Start the server:
   ```bash
   npm start
   ```

4. Open `http://localhost:3000` and enter `2027`.
