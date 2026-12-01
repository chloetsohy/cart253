# MIDNIGHT BEATS

Chloe Tso

[View this project online](https://chloetsohy.github.io/cart253/FinalProject/)

## Description
Midnight Beats is an interactive rhythm game that detects bpm to generate notes. There are currently 3 songs for users to choose from: "Angel Bite", "Iconic Heart" and "Bad Apple!!". Users are first brought into the menu page, then is asked to choose a song out of the 3. Once hte selection is completed, users are directed to the game page. Once the game ends, a result summary displays, showing the user's stats based on perfect, good, okay and misses. 

This game was inspired by one of my events prototype, where I initially created an extremely simplified version of a rhythm game. As someone who loves gaming, I wanted to create something related of this sort, hence decided to research into other rhythm game, such as Rhythm Hive and Project Sekai. Doing this research allowed me to thoroughly understand the logic behind the game's screen changes, UI and engine functions. In addition, I realised most desktop rhythm game uses 4 main buttons: usually DFJK. In order to pass individual notes to each lane, I would have to effectively use functions and pass different arguments for different lanes.

![Illustrator workspace](assets/images/Illustrator.png)


I first created my background Illustration on Illustrator, as it gave me the more flexibility over shapes and colouring. Afterwards, I imported into the js file as a SVG. 

One main issue I faced was the notes generation. Initially I wanted to use the FFT analyse in p5.js that detects audio wavelengths, and I would assign notes based on the frequency. However, I figured out it would be difficult to implement as beats, lyrics and drums can all affect how the wavelengths are detected. While it might be repetitive, I ended up switched to using BPM as the translation from audio to notes as it lead to more accuracy. Moreover, a unique element I wanted to include was the song bar timer line. This was useful to indicate how long time left the user has for the song. 

Overall, this project allowed me to deepen my understanding in state management, audio-visual syncing and function manipulation. This included feedback and gameplay testing in order to swap my approach for a smoother player experience. In the future, I would love to expand this project by adding custom beatmap editors and a larger range of song choice to make the gameplay more enjoyable.

## Attribution

This part attributes any code, assets or other elements used taken from other sources.

> - This project uses [p5.js](https://p5js.org).
> - Images are found and imported from Google.

Song Credits:
> - Angel Bite by Tomorrow By Together (https://youtu.be/M9G4guYg-i8?si=I0r_xUQtt9NmrvaV)
> - Iconic Heart by Hearts2Hearts (https://youtu.be/chl0R8C4NJ8?si=fs5RB32h9Xm85sIA)
> - Bad Apple!! by Alstroemeria Records & ZUN (https://youtu.be/FtutLA63Cp8?si=m4o2AfUQySpga1mQ)


## License
This project is part of Chloe's CART 253 coursework Final Project. 