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
    text("Press any key to start...", width / 2, height / 2 + 400);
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






/**
 * -----DRAWS THE RECTANGLE CONTAINING EACH SONG CHOICE
 * by simply passing functions i don't have to manually repeat the steps for drawing the song information 3 times
 */
function drawRect(x, y, rectWidth, rectHeight, radius, song) {
  push();
  rectMode(CENTER);
  noStroke();
  fill(255, 100);

  // hovering to change cursor to hand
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
  // draws the shadowed box containing the songs
  rect(x, y, rectWidth, rectHeight, radius);


  // song informations
  fill(255);
  textFont(customFont);
  textAlign(CENTER, CENTER);
  textSize(30);
  text(song.title, x, y - rectHeight / 2 + 50);

  textSize(20);
  // gets artist/length information by calling the current song and accessing its respective varibles in the array
  text("by " + song.artist + "\nLength: " + song.length + " seconds", x, y - rectHeight / 2 + 450);

  song.img.resize(300, 0);
  image(song.img, x - 150, y - rectHeight / 2 + 100);
  pop();

}


/**
 * -----SONG TIME FUNCTION, accesses the web audio context and gets how much longer the audio has 
 */
function songTime() {
  return getAudioContext().currentTime - songStartTime;
}



/**
 * -----PASSES SONG INTO THE START SONG FUNCTION
 * it tracks all the judgements, and calling the generating beat function. It is also responsible for changing the screen state and songstarted boolean
 */
function startSong(song) {
  currentSong = song;
  score = {
    perfect: 0,
    good: 0,
    okay: 0,
    misses: 0
  }

  // pass it to generate beat for the generation based on bpm and song duration
  let duration = currentSong.length;
  generateBeat(song.bpm, song.length);

  songStartTime = getAudioContext().currentTime + startDelay;

  songStarted = false;
  screen = "game";
}


function generateBeat(bpm, songDuration) {
  notes = [];
  let beatInterval = 60 / bpm;// divided by a minute
  let beatDelay = 1;

  // set to start notes after the first few second delay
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
  if (!currentSong) { // conditional check
    return;
  }

  noCursor();

  // playing song if meets conditions
  if (!songStarted && songTime() >= 0) {
    currentSong.sound.play();
    songStarted = true;
  }


  // caling other functions to draw the judgements, text and lanes
  drawLanes();
  updateMisses();
  drawNotes();
  drawFeedback();
  drawGameInfo();
  drawBar();

  if (songTime() >= currentSong.length) {
    screen = "results";
  }

  // escape key back to song selection
  if (screen === "game" && key === 'Escape') { // ESC key
    currentSong.sound.stop();
    screen = "songs";
  }

}



/**
 * -----DRAWING LANES FUNCTION
 **/
function drawLanes() {

  let layout = getLaneLayout();
  push();
  //draw the 4 lanes using for loop
  for (let i = 0; i < 4; i++) {
    let x = layout.startX + i * layout.laneWidth;

    // the semi-transparent rectangle behind the lanes
    fill(0, 150);
    stroke(255, 153);
    strokeWeight(2);
    rect(x + 3, layout.topY, layout.laneWidth - 6, layout.hitY - layout.topY + 20, 10);

    // hit line
    stroke(255);
    strokeWeight(3);
    line(x + 8, layout.hitY, x + layout.laneWidth - 8, layout.hitY);

    // insert the keys from index 0-3
    drawButton(x + layout.laneWidth / 2, layout.hitY + 52, layout.laneWidth - 20, 50, keys[i]);
  }

  pop();
}


/**
 * -----DRAW BUTTON FUNCTION 
 * draws the button for the lane and detects if the key is being held down to draw an outline around the box
 */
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


/**
 * -----DRAWS THE GAME INFO FUNCTION
 * contains the text on top left and top right of the screen, including the current song and combo 
 */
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
  let currentTime = songTime(); // get the current time of the song
  let layout = getLaneLayout(); // get the layout of the lanes

  push();
  noStroke();
  fill('white');

  // check if the notes are judged or not, if they are judged, skip to the next note
  for (let note of notes) {
    if (note.judged) {
      continue;
    }

    // calculate the time until the note reaches the hit line
    let timeUntilHit = note.time - currentTime;


    // drawing from top to the y position of the hit line
    let y = layout.hitY - (timeUntilHit / travelTime) * layout.hitY;

    if (y < layout.topY || y > layout.hitY + 20) {
      continue;
    }

    // drawing the x position by getting start and adding lanewidth + the lane num
    let x = layout.startX + note.lane * layout.laneWidth;


    let noteWidth = layout.laneWidth - 20;


    let noteHeight = 25;

    rect(x + 10, y - noteHeight / 2, noteWidth, noteHeight, 5);
  }

  pop();

}


/**
 * -----KEY PRESSED FUNCTION
 * contains starting the audio, conditionals to change screen and seeing if the key pressed is one of the 4 main keys, if it is, it passes the lane to the hitnote function 
 */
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



/**
 * -----HIT NOTE FUNCTION
 * logic for handling a note bit 
 */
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


/**
 * -----REGISTER HIT FUNCTION
 * if it is a hit, it updates score and combo and shows whcih judgement message it is 
 */
function registerHit(note, judgement) {
  note.judged = true;
  note.hit = true;

  score[judgement]++;
  combo++;

  feedback = judgement.toUpperCase();

  feedbackTimer = 30; // show feedback for 30 frames


}


/**
 * -----UPDATE MISSES FUNCTION
 * if miss, reset combo and showx miss message 
 */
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


/**
 * -----FEEDBACK FUNCTION
 * generates the text colour for the specific feedback mesage 
 */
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


/**
 * -----BAR FUNCTION
 * drawxs the bar on the top of the game screen showing how long users still have left of the song 
 */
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


/**
 * -----RESULTS FUNCTION
 * drawx the results showing all the judgement scores user got, it then keys if mousepressed to detect going back to the main menu 
 */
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

  // flashing text like the main menu
  if (frameCount % 60 < 40) {
    textSize(25);
    text("Click anywhere to return to menu...", width / 2, height / 2 + 170);
  }


  if (mouseIsPressed) {
    screen = "menu";
  }
  pop();
}
