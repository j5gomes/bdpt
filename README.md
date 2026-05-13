# BD Portugal

A reference database for Portuguese comic books (banda desenhada) — cataloguing series, albums, authors, and publishers. Inspired by [Bedetheque](https://www.bedetheque.com) and [Letterboxd](https://letterboxd.com), combining encyclopaedic cataloguing with reading tracking, collection management, and social features for the Portuguese-speaking market.

## Stack

| Layer         | Technology                   |
| ------------- | ---------------------------- |
| Frontend      | React 19 + TypeScript        |
| Routing       | TanStack Router (file-based) |
| Data fetching | TanStack Query               |
| Backend       | Hono (Node.js)               |
| Database      | PostgreSQL + Prisma ORM      |
| Styling       | Tailwind CSS v4              |
| Bundler       | Vite                         |
| Icons         | Phosphor Icons               |

## Development

```bash
# Start database
docker compose up -d

# Install dependencies
npm install

# Push schema and seed
npm run db:push
npm run db:seed

# Start dev servers (web + API)
npm run dev
```

- Web: http://localhost:3000
- API: http://localhost:3001

---

## Features

### Authentication

- [ ] It should be able to register via email and password;
- [ ] It should be able to log in via email and password;
- [ ] It should be able to log in via Google, Apple or Facebook;
- [ ] It should be able to recover password via email;
- [ ] It should be able to verify email on registration;
- [ ] It should be able to set a profile as public or private;

### User Profile

- [ ] It should be able to set an avatar and banner;
- [ ] It should be able to write a bio and add external links;
- [ ] It should be able to display personal statistics (albums read, series completed, favourite authors, most-read publishers, favourite genres, reading pace);
- [ ] It should be able to display a "Top 4" favourites section;
- [ ] It should be able to view an activity history;

### Catalogue

- [ ] It should be able to list albums with title, series, volume, cover, synopsis, publication date, publisher, ISBN, language, country, genre, format, and page count;
- [ ] It should be able to link editions across different publishers (Portuguese, Brazilian, French, American, etc.);
- [ ] It should be able to navigate a chronological timeline of a series;
- [ ] It should be able to distinguish between series, spin-offs, re-editions, omnibuses and compilations;
- [ ] It should be able to view all volumes of a series from an album page;

### Authors

- [ ] It should be able to display an author profile with photo and biography;
- [ ] It should be able to list an author's bibliography divided by role (writer, illustrator, colourist, letterer, translator);
- [ ] It should be able to navigate from an album to its authors' pages;

### Reading Tracking

- [ ] It should be able to mark an album with a reading status: Want to Read, Reading, Read, Re-reading, Abandoned, Completed;
- [ ] It should be able to log a reading entry with date, rating, review, and personal notes;
- [ ] It should be able to view a reading diary and calendar;

### Ratings & Reviews

- [ ] It should be able to rate an album on a 0.5–5 star scale;
- [ ] It should be able to write a review with optional spoiler tag;
- [ ] It should be able to like and comment on reviews;
- [ ] It should be able to view popular reviews and reviews from followed users;
- [ ] It should be able to see a rating distribution chart per album;

### Lists

- [ ] It should be able to create custom lists (rankings, themed lists, reading orders, best of year);
- [ ] It should be able to collaborate on shared lists;
- [ ] It should be able to add an album to a list from the album page;

### Collection

- [ ] It should be able to mark an album as owned, sold, lent, or on wishlist;
- [ ] It should be able to record condition and physical location of a copy;
- [ ] It should be able to add albums to collection via ISBN/barcode scanner;
- [ ] It should be able to view collection statistics (total volumes, incomplete series, dominant publisher);

### Social

- [ ] It should be able to follow and unfollow other users;
- [ ] It should be able to view a personalised feed of recent readings, reviews, lists, and acquisitions;
- [ ] It should be able to see what friends and followers are reading;
- [ ] It should be able to discover trending albums in Portugal;
- [ ] It should be able to share albums and lists externally;

### Discovery & Search

- [ ] It should be able to search by title, author, publisher, genre, country, year, rating, series status, language, and format;
- [ ] It should be able to filter a page by multiple criteria and clear all filters;
- [ ] It should be able to receive recommendations based on reading history, ratings, and followed users;
- [ ] It should be able to browse editorial highlights, weekly picks, and Portuguese releases;

### Portuguese Market

- [ ] It should be able to view a national release agenda with upcoming launches and events;
- [ ] It should be able to browse dedicated profiles for Portuguese publishers;
- [ ] It should be able to filter and highlight albums by Portuguese authors;
- [ ] It should be able to link to purchase from the publisher's site, Fnac, Wook, and Bertrand;

### Admin & Moderation

- [ ] It should be able to manage albums, covers, and metadata via a CMS;
- [ ] It should be able to approve community-submitted entries and edits;
- [ ] It should be able to report and moderate reviews (spam, spoilers, abuse);
