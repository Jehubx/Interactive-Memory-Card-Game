# Memory Game

A fun, interactive, animal-themed Memory Card Game built with HTML, CSS, and Vanilla JavaScript. This project was created as a school assignment.

## Features

- **Multiple Difficulty Levels**: Choose between 4x4, 5x5, and 6x6 grid sizes.
- **Dynamic Scoring**: Score is calculated based on total pairs, time elapsed, and number of attempts.
- **Interactive Audio**: Each animal card has its own unique sound that plays when flipped.
- **High Score System**: Tracks the top 5 scores for each level using local storage.
- **Player Profiles**: Enter your name at the start to track your progress.
- **Responsive Design**: Playable on different screen sizes.

## Project Structure

```text
/
├── index.html          # Main entry point
├── memory.js           # Core game logic
├── style/              # CSS stylesheets
│   └── game.css
├── json/               # Game data
│   └── cards.json
├── img/                # Animal images and card covers
└── sound/              # Audio files for animals and game events
```

## Getting Started

To run this game locally, you will need a local web server because the game fetches card data from a JSON file, which may be blocked by browser security policies (CORS) if opened directly from the file system.

### Option 1: Using XAMPP (Recommended)

XAMPP is a popular local server environment.

1.  **Download and Install XAMPP**: Get it from [apachefriends.org](https://www.apachefriends.org/).
2.  **Move the Project**: Copy the entire project folder into the XAMPP `htdocs` directory:
    - Windows: `C:\xampp\htdocs\memory`
    - macOS: `/Applications/XAMPP/htdocs/memory`
3.  **Start Apache**: Open the XAMPP Control Panel and click **Start** next to "Apache".
4.  **Play the Game**: Open your web browser and go to `http://localhost/memory`.

### Option 2: Using VS Code Live Server

If you use Visual Studio Code, this is the easiest way.

1.  Open the project folder in VS Code.
2.  Install the **Live Server** extension by Ritwick Dey.
3.  Right-click `index.html` and select **Open with Live Server**.

### Option 3: Using Python

If you have Python installed, you can start a server quickly from your terminal.

1.  Open your terminal/command prompt.
2.  Navigate to the project directory.
3.  Run the following command:
    - Python 3: `python -m http.server 8000`
    - Python 2: `python -m SimpleHTTPServer 8000`
4.  Open your browser and go to `http://localhost:8000`.

## How to Play

1.  Enter your name when prompted.
2.  Select a field size (4x4, 5x5, or 6x6) from the dropdown menu to start the timer.
3.  Click on a card to flip it and hear the animal's sound.
4.  Find two identical animals to make a match.
5.  Match all pairs as quickly and with as few attempts as possible to get a high score!

## Technologies Used

- **HTML5**: For structure and content.
- **CSS3**: For styling and responsive layout.
- **JavaScript (ES6+)**: For game logic and interactivity.
- **JSON**: To store and manage card data.
- **LocalStorage**: To persist player names and high scores.

## Owner

Developed and maintained by **iXluda-Tech**.
