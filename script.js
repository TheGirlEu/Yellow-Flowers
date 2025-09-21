    // Generar corazones aleatorios
    function createHeart() {
      const heart = document.createElement("div");
      heart.classList.add("heart");
      heart.innerHTML = "❤";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.fontSize = Math.random() * 10 + 10 + "px";
      heart.style.animationDuration = (3 + Math.random() * 3) + "s";
      document.body.appendChild(heart);

      setTimeout(() => { heart.remove(); }, 6000);
    }
    setInterval(createHeart, 400);

    // Efecto explosión
    function explode(x, y) {
      for (let i = 0; i < 20; i++) {
        const particle = document.createElement("div");
        particle.classList.add("particle");
        particle.innerHTML = "💛";
        particle.style.left = x + "px";
        particle.style.top = y + "px";
        const angle = Math.random() * 2 * Math.PI;
        const distance = Math.random() * 120;
        const dx = Math.cos(angle) * distance + "px";
        const dy = Math.sin(angle) * distance + "px";
        particle.style.setProperty("--x", dx);
        particle.style.setProperty("--y", dy);
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 800);
      }
    }

    const btn = document.getElementById("recibirBtn");
    const videoContainer = document.getElementById("videoContainer");
    const video = document.getElementById("video");

    btn.addEventListener("click", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = rect.left + rect.width / 2;
      const y = rect.top + rect.height / 2;
      explode(x, y);

      // Desaparecer botón y texto
      btn.style.display = "none";
      document.querySelector("h1").style.display = "none";

      // Mostrar video
      setTimeout(() => {
        videoContainer.style.display = "block";
        video.play();
      }, 600);
    });

    // Pausar/Reanudar con click
    video.addEventListener("click", () => {
      if (video.paused) {
        video.play();
      } else {
        video.pause();
      }
    });