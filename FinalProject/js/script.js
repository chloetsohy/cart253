/**
 * Rhythm Game
 * Chloe Tso
 * Midnight Beats is an interactive rhythm game that detects bpm to generate notes. There are currently 3 songs for users to choose from. 
 */

"use strict";


/**
 * -----VARIABLE DECLARATIONS
 */
let screen = "menu";
let bgSvg;
let customFont;
let songImg1;
let songImg2;
let songImg3;

let songStarted = false;

let songStartTime = 0;
let songs = [];
let currentSong = null;
let glowAmount;

// NOTE FALLING LOGIC 
let notes = [];
let travelTime = 1;
let hits = 0;
let misses = 0;


let score = {
  perfect: 0,
  good: 0,
  okay: 0,
  misses: 0
}

let combo = 0;
let feedback = "";
let feedbackTimer = 0;


// JUDGEMENT WINDOWS
const perfectWindow = 0.08;
const goodWindow = 0.15;
const okayWindow = 0.22;
const missWindow = 0.25;

let startDelay = 1;

let arrowImg;
let cursorImg;
// the 4 main keys for the game
const keys = ["D", "F", "J", "K"];



// setup description
async function setup() {

  // await setupRhythm();

  createCanvas(windowWidth, windowHeight);

  bgSvg = await loadImage("assets/images/background.png");
  customFont = await loadFont("assets/Minecraft.ttf");

  // load songs and images into array, contains all information for respective songs
  songs = [
    {
      title: "Angel Bite",
      artist: "TXT",
      length: 76,
      bpm: 130,
      img: await loadImage("assets/images/songImg1.png"),
      sound: await loadSound("assets/sounds/angelBite.mp3")
    },
    {
      title: "Iconic Heart",
      artist: "Hearts2Hearts",
      length: 90,
      bpm: 150,
      img: await loadImage("assets/images/songImg2.png"),
      sound: await loadSound("assets/sounds/iconicHeart.mp3")
    },
    {
      title: "Bad Apple",
      artist: "Alstroemeria Records & ZUN",
      length: 42,
      bpm: 276, // 138 original
      img: await loadImage("assets/images/songImg3.png"),
      sound: await loadSound("assets/sounds/badApple.mp3")
    }
  ];

  textFont(customFont);
}


/**
 * draw function uses conditionals to detect which state the game is currently in and calls that function to draw the screen
*/
function draw() {
  background('#ffffff');

  // loads the image as background
  image(bgSvg, 0, 0, width, height);

  if (screen === "menu") {
    drawMenu();
  }

  else if (screen === "songs") {
    drawSongs();
  }

  else if (screen === "game") {
    drawGame();
  }

  else if (screen === "results") {
    drawResults();
  }
}



// window resize to fit the screen size
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}



/**
 * -----DRAW MENU FUNCTION
 */
function drawMenu() {

  push();
  fill('white');


  // WELCOME TEXT
  textFont(customFont);
  textSize(70);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  text("Welcome to Midnight Beat", width / 2, height / 2 - 310);

  // using modulus to detect the frame count and make the text blink
  if (frameCount % 60 < 40) {
    textStyle(NORMAL);
    textSize(25);
    text("Press any key to start...", width / 2, height / 2 + 370);
  }



  if (keyIsPressed) {
    screen = "songs";
  }

  pop();

}


/**
 * -----DRAW SONGS FUNCTION
 */
function drawSongs() {
  cursor(ARROW);
  push();
  rectMode(CENTER);
  noStroke();
  fill(0, 150);
  rect(width / 2, height / 2, 1850, 900, 7);

  textFont(customFont);
  textSize(70);
  textStyle(BOLD);
  textAlign(CENTER, CENTER);
  fill('white');
  text("Select a song to play:", width / 2, height / 2 - 330);


  for (let i = 0; i < songs.length; i++) {
    let song = songs[i];
    drawRect(width / 2 - 500 + i * 500, height / 2 + 30, 420, 500, 20, song);
  }

  pop();

}







function drawRect(x, y, rectWidth, rectHeight, radius, song) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 100);

  let hovering = mouseX > x - rectWidth / 2 && mouseX < x + rectWidth / 2 &&
    mouseY > y - rectHeight / 2 && mouseY < y + rectHeight / 2;

  if (hovering) {
    cursor(HAND);
    rectWidth += 20;
    rectHeight += 20;

    if (mouseIsPressed && screen === "songs") {
      startSong(song);
    }
  }

  rect(x, y, rectWidth, rectHeight, radius);

  fill(255);
  textFont(customFont);
  textAlign(CENTER, CENTER);
  textSize(30);
  text(song.title, x, y - rectHeight / 2 + 50);

  textSize(20);
  text("by " + song.artist + "\nLength: " + song.length + " seconds", x, y - rectHeight / 2 + 450);

  song.img.resize(300, 0);
  image(song.img, x - 150, y - rectHeight / 2 + 100);
  pop();

}

function songTime() {
  return getAudioContext().currentTime - songStartTime;
}

function startSong(song) {
  currentSong = song;
  score = {
    perfect: 0,
    good: 0,
    okay: 0,
    misses: 0
  }

  let duration = currentSong.length;
  generateBeat(song.bpm, song.length);

  songStartTime = getAudioContext().currentTime + startDelay;

  songStarted = false;
  screen = "game";
}


function generateBeat(bpm, songDuration) {
  notes = [];
  let beatInterval = 60 / bpm;
  let beatDelay = 1;

  for (let beatTime = beatDelay; beatTime < songDuration; beatTime += beatInterval) {
    notes.push({
      time: beatTime,
      lane: floor(random(4)), // random lane between 0 and 3
      judged: false
    })
  }
}


function getLaneLayout() {
  let laneWidth = min(155, width * 0.2);
  let startX = (width - laneWidth * 4) / 2;
  let topY = 40;
  let hitY = height - 115;

  return { laneWidth, startX, topY, hitY };
}



//----- GAME FUNCTION
function drawGame() {
  if (!currentSong) {
    return;
  }

  noCursor();

  if (!songStarted && songTime() >= 0) {
    currentSong.sound.play();
    songStarted = true;
  }


  drawLanes();
  updateMisses();
  drawNotes();
  drawFeedback();
  drawGameInfo();
  drawBar();

  if (songTime() >= currentSong.length) {
    screen = "results";
  }

  if (screen === "game" && key === 'Escape') { // ESC key
    currentSong.sound.stop();
    screen = "songs";
  }

}


function drawLanes() {

  let layout = getLaneLayout();
  push();
  //draw the 4 lanes using for loop
  for (let i = 0; i < 4; i++) {
    let x = layout.startX + i * layout.laneWidth;

    fill(0, 150);
    stroke(255, 153);
    strokeWeight(2);
    rect(x + 3, layout.topY, layout.laneWidth - 6, layout.hitY - layout.topY + 20, 10);

    // hit line
    stroke(255);
    strokeWeight(3);
    line(x + 8, layout.hitY, x + layout.laneWidth - 8, layout.hitY);

    drawButton(x + layout.laneWidth / 2, layout.hitY + 52, layout.laneWidth - 20, 50, keys[i]);
  }

  pop();
}


function drawButton(x, y, w, h, label) {
  rectMode(CENTER);

  noStroke();
  fill('white');
  rect(x, y, w, h, 10);

  // outline around the box while key is held
  if (keyIsDown('Key' + label)) {
    noFill();
    stroke('white');
    strokeWeight(3);
    rect(x, y, w + 12, h + 12, 14);
  }

  fill(15);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(24);
  text(label, x, y);

  rectMode(CORNER);
}


function drawGameInfo() {
  push();
  textAlign(LEFT, TOP);
  textSize(20);
  textStyle(BOLD);

  if (currentSong) {
    fill('white');
    text("NOW PLAYING: " + currentSong.title.toUpperCase() + "\nPress ESC to return to song selection", 40, 45);
  }

  pop();


  push();
  textAlign(RIGHT, TOP);
  textSize(20);
  textStyle(BOLD);
  fill('white');
  text("COMBO: " + combo, width - 40, 45);
  pop();

}




//------- NOTE GENERATION
function drawNotes() {
  let currentTime = songTime();
  let layout = getLaneLayout();

  push();
  noStroke();
  fill('white');

  for (let note of notes) {
    if (note.judged) {
      continue;
    }

    let timeUntilHit = note.time - currentTime;


    // drawing from top to the y position of the hit line
    let y = layout.hitY - (timeUntilHit / travelTime) * layout.hitY;

    if (y < layout.topY || y > layout.hitY + 20) {
      continue;
    }

    // drawing the x position by getting start and adding lanewidth + the lane num
    let x = layout.startX + note.lane * layout.laneWidth;


    let noteWidth = layout.laneWidth - 20;

    let noteHeight = 25 + sin(frameCount * 0.2) * 3;

    rect(x + 10, y - noteHeight / 2, noteWidth, noteHeight, 5);
  }

  pop();

}

function keyPressed() {

  userStartAudio();

  if (screen === "menu" && keyCode === "ENTER") {
    screen = "songs";
  }


  if (screen !== "game") {
    return;
  }


  let pressedKey = key.toUpperCase();
  let lane = keys.indexOf(pressedKey);

  if (lane === -1) {
    return
  }

  hitNote(lane);
}


function hitNote(lane) {

  let closestNote = null; // storing note closest to the hit line
  let smallDiff = 999999;

  for (let i = 0; i < notes.length; i++) {
    let note = notes[i];

    if (!note.judged && note.lane === lane) {
      let diff = abs(note.time - songTime());

      // update the closest note if the diff is smaller than the previous one
      if (diff < smallDiff) {
        smallDiff = diff;
        closestNote = note;
      }
    }
  }

  // if closest note is found u pass it to register what the judgement is
  if (closestNote !== null) {
    if (smallDiff <= perfectWindow) {
      registerHit(closestNote, "perfect");
    } else if (smallDiff <= goodWindow) {
      registerHit(closestNote, "good");
    } else if (smallDiff <= okayWindow) {
      registerHit(closestNote, "okay");
    }
  }


}



function registerHit(note, judgement) {
  note.judged = true;
  note.hit = true;

  score[judgement]++;
  combo++;

  feedback = judgement.toUpperCase();

  feedbackTimer = 30; // show feedback for 30 frames


}


function updateMisses() {
  for (let note of notes) {
    if (note.judged) {
      continue;
    }

    let currentTime = songTime();
    if (currentTime > note.time + missWindow) {
      note.judged = true;
      score.misses++;
      combo = 0;
      feedback = "MISS";
      feedbackTimer = 30; // show feedback for 30 frames
    }

  }

}


function drawFeedback() {
  if (feedbackTimer > 0) {
    textAlign(CENTER, CENTER);

    textStyle(BOLD);
    textSize(30);

    let colour = 'white';

    if (feedback === "PERFECT")
      colour = "#77e371";

    if (feedback === "GOOD")
      colour = "#7c93de";

    if (feedback === "OKAY")
      colour = "#FFD166";

    if (feedback === "MISS")
      colour = "#EF476F";

    fill(colour);
    text(feedback, width / 2, height / 2);

    feedbackTimer--;
  }

}

function drawBar() {
  noStroke();
  rectMode(CORNER);
  let barWidth = width * 0.982;
  let barHeight = 10;
  let barX = (width - barWidth) / 2;
  let barY = 13;

  fill(0, 150);
  rect(barX, barY, barWidth, barHeight);

  if (currentSong) {
    let progress = constrain(songTime() / currentSong.length, 0, 1);
    fill(255);
    rect(barX, barY, progress * barWidth, barHeight);
  }
}


function drawResults() {
  push();
  rectMode(CENTER);
  noStroke();
  fill(0, 150);
  rect(width / 2, height / 2, 750, 600, 20);

  textAlign(CENTER, CENTER);
  fill('white');
  textFont(customFont);
  textSize(70);
  textStyle(BOLD);
  text("RESULTS", width / 2, height / 2 - 170);

  textSize(30);
  textStyle(NORMAL);
  text("PERFECT: " + score.perfect + "\nGOOD: " + score.good + "\nOKAY: " + score.okay + "\nMISSES: " + score.misses, width / 2, height / 2);

  if (frameCount % 60 < 40) {
    textSize(25);
    text("Click anywhere to return to menu...", width / 2, height / 2 + 170);
  }

  if (mouseIsPressed) {
    screen = "menu";
  }
  pop();
}
