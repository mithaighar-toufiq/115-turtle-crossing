# #115 Turtle Crossing — Intermediate

A Frogger-style canvas game: guide the turtle across six traffic lanes to the safe grass — one offline HTML file.

## Features
- 6 traffic lanes with alternating directions; cars wrap around the screen.
- Levels: each successful crossing scores 100 points and the next level's traffic is faster (extra car per lane from level 4).
- 3 lives, collision detection, game-over and restart flow, pause/resume (button or Space).
- Controls: Arrow keys / WASD, on-screen touch pad, and swipe/tap on the canvas.
- Best level reached is saved in localStorage; HUD shows level, score, lives, best.
- Canvas-drawn turtle and cars (no image assets); responsive layout.

## Run
Open `index.html` in any browser (works from `file://`, fully offline) and press Start.

## Tech
Vanilla HTML/CSS/JavaScript, Canvas 2D, requestAnimationFrame, localStorage.

## Limits
- Single-player, no sound, no online leaderboard.
- Difficulty scales by speed only; lane layout is fixed.

Built by MITHAIGHAR TOUFIQ
