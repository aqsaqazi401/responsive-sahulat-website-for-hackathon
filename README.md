# Sahulat – Home Services Website

## About the Project

Sahulat is a simple and responsive home services website designed to help users find professionals for different household services.

The website allows users to explore services, view professionals, search for services, and submit a booking request.

**Tagline:** Your Home, Our Care.

## Features

- Responsive navigation bar with mobile menu
- Attractive homepage and hero section
- Search for home services
- Six home service categories
- Dynamic professional listings loaded from JSON
- Professional ratings
- Book Now buttons
- Booking form with input validation
- Prevents users from selecting past booking dates
- Smooth scrolling between sections
- Responsive design for desktop, tablet, and mobile

## Services Available

1. Plumbing
2. Electrical
3. Cleaning
4. AC Repair
5. Painting
6. Carpentry

## Technologies Used

- **HTML5:** Website structure
- **CSS3:** Styling, layout, colors, and responsiveness
- **JavaScript:** Search, navigation, service selection, provider loading, and booking form functionality
- **JSON:** Stores professional information

## Project Structure

```text
Sahulat/
│
├── index.html
├── style.css
├── script.js
├── providers.json
└── README.md
```

## How to Run the Project

1. Download or clone this repository.
2. Open the project folder in Visual Studio Code.
3. Make sure all four project files are in the same folder.
4. Install the Live Server extension if you do not already have it.
5. Right-click `index.html`.
6. Select **Open with Live Server**.

The website will open in your browser.

**Important:** Use Live Server because JavaScript uses `fetch()` to load professional data from `providers.json`.

## JSON Data

The `providers.json` file contains sample professional information.

Each professional has:

- `id` – Unique identification number
- `name` – Professional's name
- `service` – Type of service provided
- `rating` – Professional rating

Example:

```json
{
  "id": 1,
  "name": "Ahmed Plumbing Services",
  "service": "Plumbing",
  "rating": 4.8
}
```

## Booking System

Users can submit a booking request by entering:

- Full name
- Phone number
- Required service
- Booking date

JavaScript checks the form fields and phone number before displaying a confirmation message.

**Note:** This is a frontend demonstration. Booking requests are not stored or sent to a real service provider because no backend or database is connected.

## Design

The website uses a clean light-mode design with green and blue colors.

- Green: `#087F5B`
- Blue: `#286AAB`
- Light Green: `#E7F6EE`
- Light Blue: `#EAF4FB`
- Background: `#F7FAF9`

## Future Improvements

- Add a backend and database.
- Store actual booking requests.
- Add professional profiles and contact details.
- Add user registration and login.
- Connect real home service providers.
- Add booking status updates.

## Author

Created as a frontend web development project.

## License

This project is created for educational and demonstration purposes.
