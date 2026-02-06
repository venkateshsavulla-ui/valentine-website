document.addEventListener("DOMContentLoaded", () => {

  const yesBtn = document.getElementById("yesBtn");
  const noBtn = document.getElementById("noBtn");
  const taunt = document.getElementById("taunt");
  const card = document.querySelector(".card");

  if (!yesBtn || !noBtn || !taunt || !card) {
    console.error("Missing HTML elements.");
    return;
  }

  // 🎵 Background music (unlocked on YES click)
  const bgMusic = new Audio("./audio/love.mp3");
  bgMusic.loop = true;
  bgMusic.volume = 0.6;
  bgMusic.muted = true; // 🔑 IMPORTANT

  const startMusic = () => {
    bgMusic.muted = false;
    bgMusic.play();
  };

  const stopMusic = () => {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  };

  const taunts = [
    "Think again 😏", "Are you sure? 🤨", "Come onnn 😭",
    "Don’t do this 💔", "My bachhu 😩", "Last chance 😍",
    "You know you want to 😌", "That’s illegal 😤",
    "Error 404: NO not found 😆", "Wrong choice 🤭",
    "Try YES chutku? 💕", "I’ll wait 🥺"
  ];

  // 💖 YES BUTTON
  yesBtn.addEventListener("click", () => {

    // 🔓 UNLOCK AUDIO HERE (THIS IS THE FIX)
    bgMusic.play().catch(() => {});
    bgMusic.pause();

    card.innerHTML = `
      <h1 class="excite">OMG 😍</h1>
      <p class="excite-sub">AISA KYAAA?💕</p>
    `;

    document.body.style.background =
      "linear-gradient(135deg, #f24e69, #cc457d)";

    taunt.innerText = "";

    setTimeout(() => {
      card.innerHTML = `
        <h1 class="gift-title">Yayyy 💕</h1>
        <p class="gift-sub">Choose one surprise 🎁</p>

        <div class="gift-card" data-gift="letter">
          <div class="gift-emoji">🎁</div><p>Gift 1</p>
        </div>

        <div class="gift-card" data-gift="gallery">
          <div class="gift-emoji">🎁</div><p>Gift 2</p>
        </div>

        <div class="gift-card" data-gift="video">
          <div class="gift-emoji">🎁</div><p>Gift 3</p>
        </div>
      `;

      document.querySelectorAll(".gift-card").forEach(gift => {
        gift.addEventListener("click", () => {

          // 💌 GIFT 1
          if (gift.dataset.gift === "letter") {
            startMusic();

            document.body.innerHTML = `
              <div class="letter-page">
                <h1>For You 💖</h1>
                <img src="images/letter.jpg" class="letter-full">
                <p class="letter-note">I wrote every word thinking of you 💌</p>
              </div>
            `;
            return;
          }

          // 📸 GIFT 2
          if (gift.dataset.gift === "gallery") {
            startMusic();

            document.body.innerHTML = `
              <div class="gallery-page">
                <h1>Our Memories 💕</h1>
                <div class="gallery-grid">
                  ${[...Array(16)].map((_, i) => `
                    <div class="gallery-card">
                      <img src="images/gallery/${i + 1}.jpg">
                    </div>
                  `).join("")}
                </div>
              </div>
            `;
            return;
          }

          // 🎬 GIFT 3 (NO MUSIC)
          if (gift.dataset.gift === "video") {
            stopMusic();

            document.body.innerHTML = `
              <div class="video-page">
                <h1>tiktoker😂😂😂😂😂😂😂😂 </h1>
                <div class="video-wrapper">
                  <video controls>
                    <source src="./videos/gift3.mp4" type="video/mp4">
                  </video>
                </div>
              </div>
            `;
          }

        });
      });

    }, 2000);
  });

  // 😈 NO BUTTON
  noBtn.addEventListener("mouseover", () => {
    const rect = card.getBoundingClientRect();
    let x, y;

    do {
      x = Math.random() * (window.innerWidth - noBtn.offsetWidth);
      y = Math.random() * (window.innerHeight - noBtn.offsetHeight);
    } while (
      x > rect.left && x < rect.right &&
      y > rect.top && y < rect.bottom
    );

    noBtn.style.position = "fixed";
    noBtn.style.left = x + "px";
    noBtn.style.top = y + "px";

    taunt.innerText = taunts[Math.floor(Math.random() * taunts.length)];
    taunt.style.left = x + "px";
    taunt.style.top = (y - 30) + "px";
  });

});
function goBackToGifts() {
  location.reload();
}
