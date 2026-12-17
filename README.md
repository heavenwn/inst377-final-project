# Stay Inspired

## Description
Stay Inspired is a website that provides motivational quotes for those seeking inspiration. 
Users can generate random quotes, save their favorite quotes, and view or remove previously saved quotes.
The website uses the ZenQuotes API to retrieve quotes and Supabase to store favorites.

## Target Browsers
- Safari (Mac)
- Google Chrome (Desktop)

## Documentation
[View Developer Manual](#developer-manual)

--- 

## Developer Manual

### Installation

1. Clone the GitHub repo
2. Open the project folder in VS Code
3. Run `npm install` to install all the required content
4. create a `.env` file
5. Add the `SUPABASE_URL` and `SUPABASE_KEY` to the file

### Running the Application

1. Open the terminal in VS Code
2. Run `node index.js` to start the server
3. Open the `http://localhost:3000` in your browser

### Testing
You can test the application manually by
- Generating a random quote on the Home page
- Saving a quote and checking for a confirmation message
- Finding the saved quotes in the Favorites page to make sure the quote was saved
- Removing a saved quote and making sure it no longer appears in the Favorites page
- Checking that the About and Help navigation links work

### API 

- GET /quotes: gets a random quote from the ZenQuotes API
- GET /favorites: gets all saved quotes from the Supabase database
- POST /favorites: Saves a quote and its author to the Supabase database.
- DELETE /favorites/:id: Removes a saved quote based on its id

### Known Bugs
- Depending on the ZenQuotes API response time, quotes might take several seconds to load
- The ZenQuotes API has a request limit, which may prevent new quotes from loading into the text box temporarily
- Saved quotes are shared across users since the website does not currently have individual accounts

### Future Development 
- Add individual user accounts and personalize favorites
- Add a search feature to look through your saved quotes
- Create website layout that is compatible for mobile devices