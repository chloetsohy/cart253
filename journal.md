# MY REFLECTIVE JOURNAL

## 14/09/2026 - Prototyping my website
  
Through this project of creating a website using Markdown and Github, I learnt firsthand how effective both tools can be Surprisingly, I found Markdown incredibly useful, as it avoided the complicated syntax that HTML has. Additionally, I particularly liked how easy and readable Markdown code is, allowing even beginners to follow. 

Regarding Github, I found it challenging to navigate the platform. There were issues in setting up my repository as I found it confusing having to connect github.com with Github Desktop. After multiple rounds of trial and errors, I was able to start hosting the website successfully. Nevertheless, I believe this platform is really efficient at website publishing, given the simple steps of just pushing the changes to Github. This tool will significantly boost productivity and optimize the performance on the whole process of creating a website. 

This website acts as the home of my artwork collection, and I hope it allows the future audience to resonate with the range of emotions I showcase through my work. I am planning to build projects that explore abstract ideas, specifically through shape configuration and colour palettes. Moreover, I hope by the interaction to this webpage, it evokes creative inspiration to others as well. 
   
   
   
## 22/09/2026 - Prototyping instructions

While making these prototypes, I was able to learn the basics of p5.js and utilise its features to create several drawings. As p5 is relatively simple to code in, I was able to grasp the overall syntax pretty quickly. This provided me opportunities to delve into more creative approaches, such as making line patterns through precision of the x-y axes. 

One dificulty I faced was finding ways to form unique shapes. One example is my abstract drawing: I had an idea of executing the same shapes but in different colours, forming depth into that specific grid. Initially it was quite challenging to discover the accurate sizing, but I eventually figured out you just had to subtract each size by an equal ratio. This ultimately led me to my final result. 

Through this project, I really enjoyed the exploration of shape manipulation, and would love to develop towards this style in the future. One example would be the image below (taken from Pinterest), where I can investigate more in lines to form 3D lookalikes.

![Pinterest example](images/pinterest-example.jpeg)


## 28/09/2026 - Prototyping variables
This prototyping project allowed me to explore a larger range of visual concepts from typography to shapes to incorporating illustrations. Variables taught me a lot about the significance of how code works, enabling me to explore more creative pathways towards these artworks.

A challenge I faced was incorporating the variable into my code. Initially, my typography movement used a sin graph, but I quickly figured it made the whole layout rather confusing. Hence, I changed to use multiple variables: an open time, hold time and close time. This quickly made the process simplier, as I only had to make open and close times the same duration for a seamless movement and transition.

What surprised me most was how a subtle shift in these numeric values led to a complete different change in each work. For example, changing the rectangle counts and frames per step heavily affected how the pattern shifting occured. 

I hope to explore more complex and abstract ideas in the future, such as possibly using variables to create moving 3D wireframes. Below attached is a project I really admire, and would love to develop my skills further to create something like this. 

![Variables example](images/variable-image.jpeg)


## 08/10/2026 - Prototyping conditionals
Through prototyping using conditionals, I was able to learnt a lot on using phyiscal interaction to produce an artwork. Conditionals allowed me to explore how code respond to human input. For example for my 2nd prototype, by changing the cursor's position based the movement, I was able to utilize if statements to change the colour of the wireframe and background. 

One challenge I faced was for the pixel art game. Initially I was quite skeptical with how the logistics would work, especially for filling in a box colour. Therefore, I decided to try is mouseIsPressed, which allowed me to detect the mouse's interactions in order to fill that specific spot in with a fill colour. After discovering this function, I ended up using it for my last prototype too, and was able to explore sound effects as well. 

What surprised me the most was how easy and simple manipulating if statements was. The syntax of it allows a simplistic way for conditionals, and I find it very helpful in the process of learning it. 

As I quite enjoyed these prototypes, I hope to utilize more of what I learnt this lesson on conditionals, and include it in all my future works. One example is below, where I hope to change the text's texture based on the cursor movements.

![Conditionals example](images/conditionals-example.gif)


## 21/10/2026 - Prototyping events
In this prototype challenge, I learnt a lot about setting up different screens using state changes. One thing that surprised me was important variables are in allowing user interaction. This was proven through my input requirements from the users, where I had to utilize the manipulation of inputs and turn it into array characters. One particular components I found extremely cool was how each event screen can change a completely different variable, such as the randomized glitchy letters in my prototype 2. 

One particularly difficult thing to implemenet was the falling lettters in my falling secrets prototype. As I wanted to loop through each letter within the input, I initially thought I simply had to use charAt(). However, this method did not allow me to seperate each indivudal letter in a simple way that allows it to be pushed easily, therefore I ultimately switched to using a collection of array. This method endeed up providing me an opportunity to easily loop through each array index, and push each letter accordingly. 

Through this project, I hope to further discover more complex manipulation of interactive media, such as using ASCII or possibly 3D models of specific letters/characters. One thing I hope readers will get out of my work is how sometimes a simple block of code can manipulate a huge chunk of the project, such as just changing a variable value. Below is an image of what I would like to explore next in my artworks. 

![Events example](images/events_example.gif)



## 29/10/2026 - Prototyping functions
Through this prototyping project focusing on functions, I learned how to create highly reusable blocks of instructions. This allowed me to clean up my canvas setup and map out certain complex components without repeating the same line over and over.

What surprised me most was how parameters instantly scale up iterations within each project. For example, instead of creating and repeating my draw function for the tomodachi status bars, simply passing the parameters to that specific function generated an entire gallery of custom functions that worked with minimal lines of code. 

The coolest part of this challenge was seeing how implementing parameters allowed my workspace to feel cleaner and less cluttered. Being able to bundle certain rules, geometric shapes, or even text, it not only enhanced readability, but also permitted me to make some unique approaches and ideas as I used to dislike the concept of repetition of codes.

Though, one difficulty I faced was grasping the concept of parameters. For instance, both my RGB mixer and tomodachi had quite some parameter variables, and it would sometimes get confusing as I mixed up certain variables up. This created some problems: int couldn't turn into floats, and ended up breaking my code. It was also confusing at first to understnad how data would be processed and passed back to the main system using 'return'. Luckily, I was able to clearly map out how the overall structure worked in the end. 

I hope that others looking at my work will understand that parameters are able to simplify and organize a programmer's workspace, and how using reusable blueprints can help build a clean structural layout of a code file.

I am eager to develop these types of work further by combining custon functions with external data sets, espesically exploring how imported data can dynamically alter visual interfaces and layouts in a program. One example is using images to create repetitions.

![Functions example](images/functions_example.jpg)



## 05/11/2026 - Prototyping arrays
This prototype allowed me to build on directly what I learnt last week with custom functions and conditionals. One particular combination I used was arrays and for loops, which permitted me to store multiple coordinates and properties in a single container and manipulate them simultaneously. 

What surprised me was how efficient this setup handles repetition. One example can be seen through my second prototype, where I was able to seamlessly create circles that followed one path (the cursor's path). I also found it very satisfying to create different opacities for similar variables, forming a unique and dimensional trail that appeared as if I was using WebGL. 

However, a major difficulty was syncing timers and arrays, particularly in my first prototype. As each word had a different rate, the timeSinceStart would overflow or fall out of alignment with other shared timing consts. In order to fix this, I needed to implement conditional checks to ensure rowProgress safety defaults to 0 until flow pattern begins again. 

Through these projects, I hope others will be inspired to take old artworks and improve/enhance it's existing features. My 3rd prototype is a prime example, where I decided to create a more abstract yet realistic appearance by including burst sparks. Looking ahead, I hope to use arrays to further experiment how it can also affect sound files, such as storing sound frequencies and mapping it to shapes, colours etc.

Difficult to find an image, hence this is a youtube link of effects I would like to attempt - mapping waves based on the sounds: [Click here to Youtube Link](https://www.youtube.com/shorts/YdtRe2rnRE0)



## 19/11/2026 - Reflective Project 1
For my final project, I decided to work on a rhythm game that extended my previous project from events. I initially began investigating existing rhythm games to draw inspirations from. Through this exploration, I was able to discover how the overall UI functions works, specially with the button presses. 

To start, I first used Illustrator to draw the background - a neon city vibe paired with pixelated fonts for a 'video game' effect. Using preload, I integrated the image as the background, and also loaded a custom font to use as the text.

I decided to create 4 main pages - menu, songs, game and results. Songs will allow the user to select pre-loaded songs, or have the choice to add a mp3 file from their device to use your own songs.

In order to show users that certain song is selected, I made the song box enlarge a little when the mouse is hovered over it. 



## 26/11/2026 - Reflective Project 2
A little busy this week- but managed to complete most of the UI aspects of my rhythm game. On the songs page, it allows users to clearly choose a song out of the 3 provided and leads them to the game page.

I was able to implement it through preload, and am looking to use FFT to detect wavelengths in order to extract exact parts of the audio for note generation.


## 30/11/2026 - Reflective Project 3
During this week, I created the note generation logic for the game screen. Initially I wanted to use the FFT analyse in p5.js that detects audio wavelengths, and I would assign notes based on the frequency. However, I figured out it would be difficult to implement as beats, lyrics and drums can all affect how the wavelengths are detected. While it might be repetitive, I ended up switched to using BPM as the translation from audio to notes as it lead to more accuracy.

Additionally, I constructed the judgement conditionals, with 4 rankings of 'perfect', 'good', 'okay' and 'miss'. Using const and declaring a press window (in seconds), the closer the note is to the hit line, the better your feedback will be. The code first detects which current note is closest to the hit line, then checks the difference between that note and the line. 

I also decided to add a song timer bar, allowing users to see how much longer of the song they have left. Lastly, a result page will be shown at the end, displaying all the judgement hits user has completed. 
