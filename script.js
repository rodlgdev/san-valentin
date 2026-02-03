document.addEventListener("DOMContentLoaded", () => {

    const yesBtn = document.getElementById("yes");
    const noBtn = document.getElementById("no");
    const message = document.getElementById("message");
    const question = document.getElementById("question");

    /* ===== CANVAS ===== */
    const canvas = document.getElementById("confetti");
    const ctx = canvas.getContext("2d");

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    /* ===== IMAGEN HIBISCO ===== */
    const hibiscusImg = new Image();
    hibiscusImg.src = "hibiscus.png";

    /* ===== FLORES ===== */
    let flowers = [];
    let animationId = null;

    function createFlowers() {
        flowers = [];
        for (let i = 0; i < 60; i++) {
            flowers.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height - canvas.height,
                size: Math.random() * 40 + 30,
                speed: Math.random() * 2 + 1,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: Math.random() * 0.02 + 0.01
            });
        }
    }

    function drawFlowers() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        flowers.forEach(flower => {
            ctx.save();
            ctx.translate(flower.x, flower.y);
            ctx.rotate(flower.rotation);

            ctx.drawImage(
                hibiscusImg,
                -flower.size / 2,
                -flower.size / 2,
                flower.size,
                flower.size
            );

            ctx.restore();

            flower.y += flower.speed;
            flower.rotation += flower.rotationSpeed;

            if (flower.y > canvas.height + flower.size) {
                flower.y = -flower.size;
                flower.x = Math.random() * canvas.width;
            }
        });

        animationId = requestAnimationFrame(drawFlowers);
    }

    function startFlowers() {
        createFlowers();
        drawFlowers();


    }

    /* ===== INTERACCIÓN ===== */
    let noClicks = 0;
    let scale = 1;

    const frases = [
        "¿Segura? ",
        "Piénsalo bien ",
        "Ándale di que sí ",
        "Ya casi dices que sí",
        "El sí se ve bonito",
        "Segura que no quieres decir que sí?",
        "Piénsalo solo un segundo más",
        "No cuesta nada decir que sí",
        "Ya casi te convences",
        "El sí suena bastante bien",
        "Sabes que quieres decir que sí",
        "No te hagas del rogar",
        "Solo di que sí",
        "El sí es una gran decisión",
        "Un sí cambiaría todo",
        "Estamos muy cerca del sí",
        "Ese no suena dudoso",
        "El sí es inevitable",
        "Di que sí y ya",
        "No luches contra el destino",
        "El sí está esperando",
        "Ya casi es un sí",
        "Te ves diciendo que sí",
        "El no se está cansando",
        "El sí gana por poco",
        "Dale una oportunidad al sí",
        "Esto sería más fácil con un sí",
        "Todos los caminos llevan al sí",
        "El sí es la opción correcta",
        "Admítelo, es un sí"
    ];

    noBtn.addEventListener("click", () => {
        noClicks++;
        scale += 0.2;
        yesBtn.style.transform = `scale(${scale})`;
        question.textContent = frases[Math.min(noClicks - 1, frases.length - 1)];
    });

    yesBtn.addEventListener("click", () => {
        question.textContent = "Juajuuuy yo sabía que ni pensarías en poner que no";
        message.textContent = "Te amo chaparrita, nos vemos el 14, paso por ti a las 7";
        message.classList.remove("hidden");
        yesBtn.style.display = "none";
        noBtn.style.display = "none";

        startFlowers();
    });

});
