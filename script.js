document.addEventListener("DOMContentLoaded", () => {
    // 1. Música y Letra Continua
    const audio = new Audio('musica.mp3');
    const lyricsContainer = document.getElementById("lyrics-container");
    const lines = [
        "Decía que nunca me enamoraría...",
        "Hasta que la encontré",
        "Decía que nunca caería a menos que fueras tú...",
        "Estaba perdido en la oscuridad",
        "Pero entonces encontré a... Manuela ❤️",
        "Decía que nunca me volvería a enamorar...",
        "Hasta que encontré a Manuela ✨"
    ];
    let lineIndex = 0;
    let isPlaying = false;

    function showNextLine() {
        if (lineIndex < lines.length) {
            lyricsContainer.innerHTML = `<p class="lyric-line">${lines[lineIndex]}</p>`;
            lineIndex++;
            setTimeout(showNextLine, 7000); 
        } else {
            lineIndex = 0;
            showNextLine();
        }
    }

    // 2. Partículas de fondo
    const particlesContainer = document.getElementById("particles");
    const symbols = ["❤️", "🌸", "✨", "💖"];
    function createParticle() {
        const particle = document.createElement("div");
        particle.classList.add("heart");
        particle.innerText = symbols[Math.floor(Math.random() * symbols.length)];
        particle.style.left = Math.random() * 100 + "vw";
        particle.style.fontSize = (Math.random() * 15 + 10) + "px";
        particle.style.animationDuration = (Math.random() * 4 + 5) + "s";
        particlesContainer.appendChild(particle);
        setTimeout(() => { particle.remove(); }, 9000);
    }
    setInterval(createParticle, 500);

    // 3. El Sobre
    const envelope = document.getElementById("envelope");
    envelope.addEventListener("click", () => {
        envelope.classList.toggle("open");
        if (!isPlaying) {
            audio.play();
            isPlaying = true;
            showNextLine();
        }
    });

    // 4. Visor de Fotos
    const boxes = document.querySelectorAll(".box-item");
    const modal = document.getElementById("modal");
    const modalImg = document.getElementById("modal-img");
    const modalTitle = document.getElementById("modal-title");
    const modalText = document.getElementById("modal-text");
    const closeBtn = document.querySelector(".close-btn");

    boxes.forEach(box => {
        box.addEventListener("click", () => {
            modalImg.src = box.getAttribute("data-img");
            modalTitle.innerText = box.getAttribute("data-title");
            modalText.innerText = box.getAttribute("data-text");
            modal.classList.remove("hidden");
        });
    });
    closeBtn.addEventListener("click", () => { modal.classList.add("hidden"); });
    window.addEventListener("click", (e) => {
        if (e.target === modal) { modal.classList.add("hidden"); }
    });

    // 5. Cálculo de Días
    const today = new Date();
    const startDating = new Date('2022-05-10T00:00:00');
    const liahBirth = new Date('2024-05-29T00:00:00');

    const msPerDay = 1000 * 60 * 60 * 24;
    const daysLove = Math.floor((today - startDating) / msPerDay);
    const daysLiah = Math.floor((today - liahBirth) / msPerDay);

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start).toLocaleString(); 
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    animateValue(document.getElementById("days-love"), 0, daysLove, 2000);
    animateValue(document.getElementById("days-liah"), 0, daysLiah, 2000);

    // 6. Lluvia de Pétalos
    const secretBtn = document.getElementById("secret-btn");
    secretBtn.addEventListener("click", () => {
        secretBtn.style.display = "none";
        for (let i = 0; i < 100; i++) {
            setTimeout(() => {
                const petal = document.createElement("div");
                petal.classList.add("petal");
                petal.innerText = "🌸"; 
                petal.style.left = Math.random() * 100 + "vw";
                petal.style.fontSize = (Math.random() * 1.5 + 0.8) + "rem";
                petal.style.animationDuration = (Math.random() * 3 + 2) + "s";
                document.body.appendChild(petal);
                setTimeout(() => { petal.remove(); }, 5000);
            }, i * 50); 
        }
    });
});
