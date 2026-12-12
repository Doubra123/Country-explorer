# Country Explorer

A responsive web app for browsing countries and territories, searching by name, filtering by region and viewing the details of each one. It gets its data from the REST Countries API. Built as the Week 2 project of a web development internship.

## Features

- Directory of country cards showing the flag, name, capital, region and population
- Search by country name (case-insensitive, updates as you type)
- Region filter: Africa, Asia, Europe, Americas and Oceania
- Search and region filter work together
- Detail view (modal) with official name, flag, capital, population, region, subregion, languages, currencies and time zones
- "Not available" fallbacks when a country is missing data, such as a flag
- Loading message, error message with a retry button, and a "no results" message
- Responsive layout for mobile and desktop
- Keyboard support: cards open with Tab and Enter, and the modal closes with Escape

## Technologies Used

- HTML5 (semantic structure)
- CSS3 (Flexbox, Grid, CSS variables, responsive layout)
- Vanilla JavaScript (Fetch API, async/await, JSON, DOM manipulation, events)
- Git and GitHub

No frameworks or libraries are used.

## API

Data comes from the REST Countries API (v5): https://restcountries.com/docs/countries

The API needs a free API key, and browser requests only work when the page's hostname is added to the key's allowed origins.

## How to Run Locally

1. Clone the repository:
   ```
   git clone https://github.com/Doubra123/country-explorer.git
   ```
2. Create a free account at https://restcountries.com/sign-up and create an API key. When creating it, add `localhost` and `127.0.0.1` as CORS allowed origins.
3. In the `js` folder, copy `config.example.js` to a new file named `config.js` and paste your key into it:
   ```js
   const API_KEY = "your-key-here";
   ```
   `config.js` is listed in `.gitignore`, so the key is never uploaded.
4. Open the `country-explorer` folder and run `index.html` with the Live Server extension in VS Code.


## Challenges and How I Resolved Them

1. The API version had changed. The older version I first tried had been shut down, so my requests failed. I read the new documentation and moved to v5, which needs an API key and returns data in a different shape.
2. Requests were blocked. I got a 401 error because I used a key from the wrong service, then a 403 because my hostname wasn't allowed. I created a key on restcountries.com and added `localhost` and `127.0.0.1` as allowed origins.
3. The API only returns 100 countries at a time. I wrote a loop that keeps requesting pages until the API says there is no more data, then joins the results (254 entries in total).
4. Some entries have missing data. For example, Abkhazia has no flag, so I added fallbacks that show "No flag available" and "Not available" instead of breaking the page.
5. The detail view looked incomplete. Languages and currencies seemed to be missing, but the modal was too tall for my screen and the rest was hidden below. I made the modal more compact.
6. Keeping my API key private. I moved the key into `js/config.js`, which Git ignores, and committed a `config.example.js` instead.



## Future Improvements

- Add sorting, for example by name or population
- Add an Antarctic option to the region filter
- Deploy the app with GitHub Pages

#

- **Author:** Doubra
- **Programme:** Personal Front-end Web Development Internship
- **Module:** Week 2 – Country Explorer