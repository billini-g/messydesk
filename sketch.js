//setup();
//draw();
let gui;
let mode = "start";
let bgColor = [220, 220, 220];
let typedText = "";
let spotifyEmbed;


// Replace with your Spotify track/playlist embed URL (add /embed/ after ://spotify.com)
const SPOTIFY_EMBED_URL = "https://open.spotify.com/embed/playlist/1DOPfUIEJ3YVcIw2UrzHsj?si=58320b250f21445a";


//  createCanvas(600, 400);


function setup() {
    createCanvas(800, 600);

    textSize(18);

    // 1. Create the typing area (hidden at start)
    textBox = createElement("textarea");
    textBox.attribute("placeholder", "Start typing here...");
    textBox.position(260, 40);
    textBox.size(500, 520);
    textBox.style("font-size", "18px");
    textBox.style("padding", "15px");
    textBox.style("border", "1px solid #ccc");
    textBox.style("outline", "none");
    textBox.style("resize", "none");
    textBox.hide();

    // Create Spotify iframe (hidden at start)
    spotifyEmbed = createElement("iframe");
    spotifyEmbed.attribute("src", SPOTIFY_EMBED_URL);
    spotifyEmbed.attribute("width", "350");
    spotifyEmbed.attribute("height", "152");
    spotifyEmbed.attribute("frameborder", "0");
    spotifyEmbed.attribute("allow", "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture");
    spotifyEmbed.position(125, 110);
    spotifyEmbed.hide();

    gui = createGui("Controls");
    gui.prototype.addButton("Start", showMenuButtons);



    ////gui = createGui("Controls");
  
    //// // Initial button
    ////gui.prototype.addButton("Start", onStartClick);

    //gui = createGui("Controls");
    //gui.prototype.addButton("Change Background", function() {
    //bgColor = [random(255), random(255), random(255)];
  //});
    
    ///let canvas = createCanvas(800, 600);
    
    //canvas.parent("canvas-container")

    //gui = createGui();
    //b = createButton("Button", 100, 50, 200, 50);

}

function draw() {

    if (mode === "type") {
    // White page with typing
    if (mode === "type") {
    background(255); // White page
  } else if (mode === "spotify") {
    background(30);
    fill(255);
    text("Click Back in the menu to return", 280, 190);
  } else {
    background(220);
  }

    //background(220);
    ////background(bgColor);
    //print("hello world")
    //console.log("hello world");
    //val = 0
    ///fill("teal")
    //fill(val)
    ///circle(400, 400, 200)

    //drawGui();

    //if (b.isPressed) {
    //    print(b.label + " pressed.");
    //}

    //if (b.isHeld) {
    //    fill(255, 0, 0);
    //    ellipse(200, 300, 100);
    //}
}
}
// --- View Switchers ---

function showMenuButtons() {
  mode = "menu";
  textBox.hide();
  spotifyEmbed.hide();
  //gui.show();

  // Clear existing buttons safely
  gui.prototype.removeControl("Start");
  gui.prototype.removeControl("Back");

  // Add the two main buttons
  gui.prototype.addButton("Write Page", openTypingPage);
  gui.prototype.addButton("Play Spotify", openSpotify);
}

function openTypingPage() {
  mode = "type";
  textBox.show();
  textBox.elt.focus(); // Automatically puts the cursor inside the box so you can type right away

  // Swap the two buttons for a Back button
  gui.prototype.removeControl("Write Page");
  gui.prototype.removeControl("Play Spotify");
  gui.prototype.addButton("Back", showMenuButtons);
  //gui.hide(); // Hides the entire GUI panel cleanly
}

function openSpotify() {
  mode = "spotify";
  spotifyEmbed.show();

  // Replace the two buttons with a Back button
  gui.prototype.removeControl("Write Page");
  gui.prototype.removeControl("Play Spotify");
  gui.prototype.addButton("Back", showMenuButtons);
}

// --- Keyboard Handling for Typing & ESC ---

//function keyTyped() {
//  if (mode === "type") {
//    typedText += key;
//  }
//}

//function keyPressed() {
//  if (mode === "type" && keyCode === BACKSPACE) {
//    typedText = typedText.slice(0, -1);
//  }

  // Return to the two buttons on ESC
//  if ((mode === "type" || mode === "spotify") && keyCode === ESCAPE) {
//    if (mode === "type") {
//      gui.prototype.removeControl("Write Page");
//      gui.prototype.removeControl("Play Spotify");
//    }
//    showMenuButtons();
//  }
//}



//function onStartClick() {
  // 1. Remove the clicked button using its exact title
//  gui.prototype.removeControl("Start");

  // 2. Add two new buttons
//  gui.prototype.addButton("Make Red", function() {
//    bgColor =;
//  });

//  gui.prototype.addButton("Make Blue", function() {
//    bgColor =;
//  });
//}


function changeBackground() {
  bgColor = [random(255), random(255), random(255)];
}

function touchMoved() {
    return false;

}

//function mouseReleased() {
//    val += 50
//}

//electron and p5.gui libraries added in