# MovieFinder

MovieFinder is a web app for discovering movies, TV shows and anime, watching trailers and bookmarking titles for later.

MovieFinder was built to make it easier to pick something to watch. Open a series and see when it next airs and explore similar titles.

![MovieFinder home page showing Dune Part Two, the search bar and a grid of recent movies](https://voyage.hackclub-assets.com/zpt3t8tzc3w929gkfxbi2cpcv06l)

## How it works

Node.js and Express render the pages while Valkeyrie stores the account data.
All movie and TV data and images come from TMDb, while dicebear is used for profile avatars.

## Current Features
- Browse movies, TV shows, and anime
- Real time search with keyboard navigation
- Movie/TV show/anime details
- Trailer and clips
- Movie collections and similar titles
- A countdown for the air date of the next episode (of an ongoing series)
- Account registration and login
- Editable profiles with auto generated PFPs
- Bookmarking movies and series
- Liking titles and managing ranked preferences
- Movie and TV watch history
- Season and episode progress tracking
- Comments on individual titles

## Planned features

- [ ] A personalised recommendation algorithm. MovieFinder already saves your likes, just need to make use of them.
- [ ] Public profiles
- [ ] Direct messages between users
- [ ] Site-wide chat
- [ ] A leaderboard

## Setup
Clone and open the repository.
```
git clone https://github.com/ibfactor/movefinder.git && cd movefinder
```
Install the necessary packages.
```
npm install
```
Run the startup script for local development.
```
npm run start
```

## AI use

AI was used for help with just one or two functions, the rest was all written by hand.
