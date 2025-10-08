const types = [
  "Painter", "Dancer", "Astronaut", "Witch", "Librarian", "Janitor", "Circus Artist", "Scientist",
  "Sailor", "Chef", "Samurai", "Traveler", "Princess", "Mechanic", "Bird Catcher", "Gardener",
  "Magician", "Archaeologist", "Time Traveler", "On the roof", "In the pool", "In the subway",
  "At a carnival", "In the forest", "In space", "On a cloud", "In a snowstorm", "In the kitchen",
  "In a museum", "On stage", "In a dream world", "Underwater"
];

const objects = [
  "Penguin", "Cat", "Dog", "Fox", "Bear", "Elephant", "Cloud", "Mushroom", "Cactus", "Fish",
  "Bird", "Owl", "Hedgehog", "Rat", "Mouse", "Frog", "Turtle", "Giraffe", "Rabbit", "Horse",
  "Raccoon", "Bee", "Spider", "Dragon", "Book", "Lamp", "Clock", "Bicycle", "Shell", "Cookie",
  "Tree", "House", "Phone", "Umbrella", "Planet", "Chest", "Teapot", "Lightning", "Mask", "Flower"
];

const qualities = [
  "Black and white", "Watercolor", "Minimalist", "Geometric", "Pixel art", "Neon",
  "Collage", "Paper cutout", "Glossy", "Graffiti", "Pastel", "Grotesque",
  "Clay", "Vintage engraving", "Childlike", "Silhouette", "Textured", "Retro", "Futuristic",
  "Abstract", "Monochrome", "Impressionist", "Cyberpunk", "Sketchy", "Surreal",
  "Doodle", "Poster style", "3D", "Cartoonish", "Lino print", "Vintage comic", "Pop art", "Gouache",
  "Line art", "Etude style"
];

function getRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generate() {
  const results = document.getElementById("results");
  results.innerHTML = "";

  for (let i = 0; i < 3; i++) {
    const comboDiv = document.createElement("div");
    comboDiv.className = "combo";
    comboDiv.innerHTML = `
      <div class="card type"><p>Type</p><p>${getRandom(types)}</p></div>
      <div class="card object"><p>Object</p><p>${getRandom(objects)}</p></div>
      <div class="card quality"><p>Quality</p><p>${getRandom(qualities)}</p></div>
    `;
    results.appendChild(comboDiv);
  }
}
