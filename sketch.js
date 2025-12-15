let table;
let counts = {};
let days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
let barHeights = [];

function preload() {
  // Load your local CSV dataset
  table = loadTable("traffic.csv", "csv", "header");
}

function setup() {
  createCanvas(800, 500);
  textAlign(CENTER, CENTER);
  rectMode(CENTER);

  // Initialize counts
  for (let d of days) {
    counts[d] = 0;
  }

  // Count incidents by weekday
  for (let r = 0; r < table.getRowCount(); r++) {
    let date = table.getString(r, "date");
    let weekday = new Date(date).getDay();
    let dayName = days[weekday];
    counts[dayName]++;
  }

  // Initialize bar animation heights
  for (let d of days) {
    barHeights.push(0);
  }
}

function draw() {
  background(20);

  fill(255);
  textSize(28);
  text("Baton Rouge Traffic Incidents by Weekday", width/2, 40);

  let maxCount = max(Object.values(counts));
  let barWidth = 80;

  translate(0, 80);

  // Draw bars
  let i = 0;
  for (let d of days) {
    let target = map(counts[d], 0, maxCount, 0, 300);

    // Smooth animation toward target bar height
    barHeights[i] = lerp(barHeights[i], target, 0.1);

    let x = 100 + i * 100;
    let barHeight = barHeights[i];

    // Color animation
    let col = color(
      150 + sin(frameCount * 0.02 + i) * 100,
      120 + sin(frameCount * 0.015 + i) * 80,
      255
    );

    fill(col);
    noStroke();
    rect(x, 350 - barHeight / 2, barWidth, barHeight, 10);

    // labels
    fill(255);
    textSize(18);
    text(d, x, 380);

    i++;
  }
}
