# Event Management Portal

> Internship Project — README File

---

## Intern Information

| Field | Details |
|---|---|
| **Intern ID** | CITS1424 |
| **Full Name** | Yuvraj Gohil |
| **No. of Weeks** | 1 Week |
| **Project Name** | Event Management Portal |
| **Project Scope** | Web-based event management system for creating and managing events, attendees, speakers, schedules, and venues |

---

## Project Overview

EventPro is a fully functional, database-free Event Management Portal built using HTML, CSS, and JavaScript. It provides a complete solution for planning and managing events of all types — conferences, workshops, concerts, weddings, corporate events, and more. The system handles everything from event creation to attendee registration, speaker management, schedule building, and venue tracking.

All data is stored in the browser's `localStorage`, making it easy to run locally without any backend or database setup.

---

## Source Code

### File Structure

```
event-management-portal/
├── index.html                  # Main dashboard page
├── README.md                   # Project documentation
├── css/
│   └── style.css               # All styling — purple/gold theme, responsive design
├── js/
│   └── app.js                  # Core logic, localStorage helpers, shared functions
└── pages/
    ├── events.html             # Event creation and management (card view)
    ├── attendees.html          # Attendee registration management
    ├── speakers.html           # Speaker profiles management
    ├── schedule.html           # Event schedule / agenda builder
    ├── venues.html             # Venue management
    └── settings.html           # Admin profile, organization info, data management
```

---

## README File

This README provides complete documentation for the Event Management Portal internship project. It covers:

- Intern identification details
- Project overview and purpose
- Complete source code file structure
- Screenshots and output image descriptions
- Full feature and technology documentation

---

## Screenshots & Output Images

| # | Screen | Description |
|---|---|---|
| 1 | Dashboard | Stats, upcoming events with capacity bars, live events, activity feed, events-by-type chart |
| 2 | Events | Event cards with type badges, capacity progress, date/venue/price, CRUD operations |
| 3 | Attendees | Registration table with ticket numbers, event linkage, status tracking |
| 4 | Speakers | Speaker profile cards with topic, organization, bio, event linkage |
| 5 | Schedule | Agenda builder — sessions sorted by time with speaker, venue, type |
| 6 | Venues | Venue cards with capacity, amenities, availability status |
| 7 | Settings | Admin profile, organization info, notifications toggles, data export |

---

## Documentation

### Features Implemented

- **Dashboard** — Live stats (total events, registrations, revenue, speakers), upcoming events with capacity bars, live event indicator, events-by-type breakdown, activity feed
- **Event Management** — Create/edit/delete events with 8 types (Conference, Workshop, Concert, Wedding, Corporate, Exhibition, Seminar, Sports), capacity tracking, ticket pricing
- **Attendee Registration** — Register attendees to events, auto ticket number generation, status tracking (Pending/Confirmed/Attended/Cancelled)
- **Speaker Management** — Speaker profiles with title, organization, topic, event assignment, color-coded cards
- **Schedule Builder** — Session-wise agenda with time, duration, speaker, venue, session type (Keynote/Panel/Session/Workshop/Break)
- **Venue Management** — Venue profiles with capacity, address, amenities, availability status
- **Search & Filter** — On Events, Attendees, Schedule, and Venues pages
- **Toast Notifications** — Feedback on every action
- **Activity Feed** — Real-time log of portal events
- **Export Data** — Download all data as JSON
- **Responsive Design** — Mobile, tablet, desktop

---

### Technologies Used

| Technology | Usage |
|---|---|
| HTML5 | Structure of all 7 pages |
| CSS3 / CSS Variables | Purple sidebar gradient, gold accents, card layouts |
| Vanilla JavaScript | All CRUD operations, data management, DOM manipulation |
| localStorage API | Persistent data without backend/database |
| Font Awesome 6 | Event and UI icons |
| Google Fonts (Space Grotesk + DM Sans) | Modern headings and body text |

---

### How to Run

1. Extract the `event-management-portal.zip` file
2. Open `index.html` in any modern browser (Chrome, Firefox, Edge)
3. No server, no installation, no database required
4. All data saves automatically in browser `localStorage`

---

### Default Demo Data Included

- **8 Events** — Conference, Workshop, Concert, Exhibition, Seminar, Sports, Wedding, Corporate
- **8 Attendees** — Registered across various events with ticket numbers
- **5 Speakers** — With titles, organizations, topics
- **5 Venues** — Convention Center, Innovation Hub, Amphitheatre, Sports Complex, Banquet Hall
- **6 Schedule Items** — Sessions with time, speaker, and venue details

---

### Data Storage (localStorage Keys)

| Key | Data |
|---|---|
| `em_events` | Event records |
| `em_attendees` | Attendee registrations |
| `em_speakers` | Speaker profiles |
| `em_venues` | Venue data |
| `em_schedule` | Schedule sessions |
| `em_activity` | Activity feed log |
| `em_notifications` | Notification items |
| `em_settings` | Admin profile and preferences |

---

*Event Management Portal — Intern ID: CITS1424 — Yuvraj Gohil — 1 Week*
