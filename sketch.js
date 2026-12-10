let state = 0;
let noteScale = ["C3", "D3", "Eb3", "F3", "G3", "A3", "Bb3"];
let synth, ctx;
let analyzer;
let rev;
let synthTypes = ["sine", "square", "triangle", "sawtooth"];
let song;
let reg;
let display;
// Keep a reference to the single menu hyperlink so draw() can show or hide it.
let link;

let recordButton;
let isRecording = false;
let recordedNotes = [];
let recordingStart = 0;

let playButton;
let playbackPart = null;

async function setup() {
  let canvas = createCanvas(800, 800);
  canvas.parent("project");
  // Create the hyperlink once here; menu() runs every frame and would create duplicates.
  // "_blank" opens the article in a new tab.
  link = createA(
    "https://www.soundgym.co/blog/item?id=what-is-a-synthesizer",
    "Would you like to know more?",
    "_blank",
  );
  // Keep the link at y = 750 and center it horizontally on the page.
  // Move its left edge to the midpoint, then shift back by half the link's width.
  link.position(0, 850);
  link.style("left", "50%");
  link.style("transform", "translateX(-50%)");
  ctx = getAudioContext();
  Tone.setContext(ctx);

  synth = new Tone.FMSynth({
    oscillator: {
      type: "sine",
    },
    envelope: {
      attack: 0.8,
      decay: 0.1,
      sustain: 0.2,
      release: 1,
    },
  }).toDestination();
  // if (keyCode == 50)
  synth = new Tone.FMSynth({
    oscillator: {
      type: "triangle",
    },
    envelope: {
      attack: 0.8,
      decay: 0.1,
      sustain: 0.2,
      release: 1,
    },
  }).toDestination();

  rev = new p5.Reverb(3);
  rev.setInput(synth);
  analyzer = new p5.FFT();
  rev.connect(analyzer);

  recordButton = new Button(340, 100, 100, 50, "Record", beginRecord);
  playButton = new Button(460, 100, 100, 50, "Play", startPlayback);

  reg = await loadImage("80A7W0.gif");
  song = await loadSound("battle.mp3");
}

function playNote(note, duration = 0.5) {
  const noteTime = Tone.now();

  synth.triggerAttackRelease(note, duration, noteTime);

  if (isRecording) {
    recordedNotes.push({
      time: noteTime - recordingStart,
      note: note,
      duration: duration,
    });
  }
}

function draw() {
  background(220);
  // Show the existing hyperlink only on the menu screen (state 0).
  link.style("display", state === 0 ? "block" : "none");

  if (state == 0) {
    menu();
    if (!song.isPlaying()) {
      song.play();
    }
  } else if (state == 1) {
    play();
    song.stop();
    recordButton.show();
    recordButton.rollover(mouseX, mouseY);

    playButton.show();
    playButton.rollover(mouseX, mouseY);
  }
}

function menu() {
  background(41, 19, 46);
  textAlign(CENTER, BASELINE);
  textSize(80);
  fill(50, 240, 255);
  textFont("mono upper");
  // text("Synth Beats", 400, 100);
  textSize(20);
  // text("By Jonathan Mahogany Jr.", 400, 130);
  text("Press enter to continue", 680, 700);

  image(reg, 150, 150, 500, 500);
}

function play() {
  background(255, 73, 219);
  fill(0);

  textSize(20);
  fill(90,52,123)
  text("Press 1-4 to change oscillator types", 100, 50);
  text(synth.oscillator.type,100,100);

  if (synthTypes == "sine") {
    text(sine, 200, 200);
  } else if (synthTypes == "triangle") {
    text(triangle, 200, 200);
  }

  let samples = analyzer.waveform();

  push();
  fill(255, 129, 50);

  beginShape();
  stroke(20);

  for (let i = 0; i < samples.length; i++) {
    let x = map(i, 0, samples.length, 0, width);
    let y = map(samples[i], -1, 1, 0, height);
    vertex(x, y);
  }
  endShape();
  pop();
}
async function mousePressed() {
  await Tone.start();

  if (state == 1) {
    if (recordButton.rollover(mouseX, mouseY)) {
      recordButton.buttonFunction();
    }

    if (playButton.rollover(mouseX, mouseY)) {
      playButton.buttonFunction();
    }
  }
}

async function keyPressed() {
  // synth.triggerAttackRelease(noteScale[int(random(noteScale.length))], "0.35");
  // Top-row keys 1–4 have keycodes 49–52 and select sine, square, triangle, and sawtooth.
  if (keyCode >= 49 && keyCode <= 52) {
    // Subtract 49 to turn the keycode into an index (0–3) in synthTypes.
    synth.oscillator.type = synthTypes[keyCode - 49];
    // Print the selected waveform so the key's result is visible in the console.
    console.log("Selected OSC:", synth.oscillator.type);
  }

  if (state == 0 && keyCode === 13) state = 1;
  else if (state == 1) {
    await Tone.start();
    console.log(keyCode);

    switch (keyCode) {
      case 65:
        playLowC();
        break;
      case 83:
        playD();
        break;
      case 68:
        playE();
        break;
      case 70:
        playF();
        break;
      case 71:
        playG();
        break;
      case 72:
        playA();
        break;
      case 74:
        playB();
        break;
      case 75:
        playHighC();
        break;
      // default:
      //   synth.triggerAttackRelease("A0", 0.5);
    }
  }

  function playLowC() {
    playNote("C4");
  }

  function playD() {
    playNote("D4");
  }

  function playE() {
    playNote("E4");
  }

  function playF() {
    playNote("F4");
  }

  function playG() {
    playNote("G4");
  }

  function playA() {
    playNote("A4");
  }

  function playB() {
    playNote("B4");
  }

  function playHighC() {
    playNote("C5");
  }
}
