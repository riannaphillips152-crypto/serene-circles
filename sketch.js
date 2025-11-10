// =================================================================

// PROJECT: The Spectrum Collective - Generative Calming Visuals

// OUTCOME 2: Generative Visual Asset Library (Circles Only Variation)

// =================================================================

// Brand Color Palette (Muted, Accessible, Sensory-Friendly)

let palette = [

  { r: 153, g: 180, b: 153 }, // Soft Sage Green

  { r: 204, g: 136, b: 102 }, // Warm Clay (Used only for particle colors now)

  { r: 187, g: 170, b: 204 }, // Pale Lavender

  { r: 240, g: 240, b: 240 }, // Near White (Background/Canvas Clear)

  { r: 80, g: 80, b: 100 }    // Darker muted tone (for subtle accents/text)

];

// Generative Parameters (Gradients are removed, but base animation speed is kept for consistency)

let baseAnimationSpeed = 0.001; // Base speed for background evolution (very slow)

// Particle System Parameters (for subtle motion)

let particles = [];

let numParticles = 60;       // Increased particles for better visual coverage

let particleSize = 80;       // Larger, soft particles

let particleSpeed = 0.2;     // Very slow particle movement

// Removed particleLife, as circles will now loop infinitely.

let particleColorAlpha = 30; // Highly transparent particles (constant alpha)

// User Control for "Quiet Mode"

let quietMode = false; // Toggle this to true for even slower/less dynamic output

function setup() {

  createCanvas(1200, 800); // Recommended size for high-res assets

  noStroke(); // No harsh outlines

  pixelDensity(1); // Ensure consistent rendering across displays

  noiseSeed(random(1000)); // Unique noise field for each run

  

  // Set the initial solid background to Near White

  background(palette[3].r, palette[3].g, palette[3].b);

  // Initialize particles

  for (let i = 0; i < numParticles; i++) {

    particles.push(new Particle());

  }

}

function draw() {

  // 1. Transparent Background Overlay: Creates subtle, calming trails for motion.

  // The low alpha (10) makes previous frames fade away slowly, preventing sharp lines.

  fill(palette[3].r, palette[3].g, palette[3].b, 10); 

  rect(0, 0, width, height);

  // Adjust speeds based on quietMode toggle

  let currentParticleSpeed = quietMode ? particleSpeed * 0.1 : particleSpeed;

  // --- 2. Draw Gentle Particles (The Moving Circles) ---

  blendMode(BLEND); // Reset blend mode for clear particle drawing

  for (let i = particles.length - 1; i >= 0; i--) {

    particles[i].update(currentParticleSpeed);

    particles[i].display();

    // Removed lifespan check. Particles now loop via screen-wrapping defined in Particle.update().

  }

  // --- 3. Display Status (Accessible Info) ---

  fill(palette[4].r, palette[4].g, palette[4].b);

  textSize(16);

  text(`Quiet Mode: ${quietMode ? 'ON' : 'OFF'} (Press 'q' to toggle)`, 20, height - 30);

  text(`Press 's' to save image asset`, 20, height - 10);

}

// =================================================================

// Particle Class: Defines the behavior of the soft, drifting circles

// =================================================================

class Particle {

  constructor() {

    this.pos = createVector(random(width), random(height));

    this.vel = p5.Vector.random2D().mult(0.1); 

    this.size = random(particleSize * 0.7, particleSize * 1.3);

    // Picks a random color from the first three muted tones (excluding near-white background)

    this.c = palette[floor(random(3))]; 

    // Removed lifespan and age properties for infinite looping

    this.noiseOffset = random(1000); // For subtle pulsing/drift

  }

  update(speed) {

    // Add very slight noise-based drift

    this.vel.add(p5.Vector.fromAngle(noise(this.noiseOffset) * TWO_PI).mult(0.01));

    this.pos.add(p5.Vector.mult(this.vel, speed * 10)); 

    // Removed age increment

    // Wrap particles around screen edges (This is the continuous looping mechanism)

    if (this.pos.x < 0) this.pos.x = width;

    if (this.pos.x > width) this.pos.x = 0;

    if (this.pos.y < 0) this.pos.y = height;

    if (this.pos.y > height) this.pos.y = 0;

    this.noiseOffset += 0.01;

  }

  display() {

    // Now uses a constant alpha (transparency) since particles don't age and fade out.

    let alpha = particleColorAlpha; 

    

    // Gentle pulsing size based on sine wave

    let currentSize = this.size * map(sin(frameCount * 0.02 + this.noiseOffset), -1, 1, 0.9, 1.1); 

    fill(this.c.r, this.c.g, this.c.b, alpha); 

    ellipse(this.pos.x, this.pos.y, currentSize, currentSize);

  }

  // Removed isDead() function

}

// =================================================================

// Control Functions: Accessibility & Asset Export

// =================================================================

function keyPressed() {

  // Toggle Quiet Mode

  if (key === 'q' || key === 'Q') {

    quietMode = !quietMode;

    console.log("Quiet Mode toggled:", quietMode);

  }

  

  // Save High-Resolution PNG Asset

  if (key === 's' || key === 'S') {

    // Use frameCount in the filename for unique, time-stamped assets

    saveCanvas('spectrum_circles_only_' + nf(frameCount, 4, 0) + '.png', 'png');

    console.log("Canvas saved!");

  }

}

