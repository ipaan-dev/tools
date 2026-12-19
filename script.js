
const intro = document.getElementById("intro");
const main = document.getElementById("main");

// Masuk ke halaman utama
document.getElementById("enter").onclick = function() {
    intro.classList.add("hidden");
    main.classList.remove("hidden");
};

// Pesan rahasia
document.getElementById("secret").onclick = function() {
    document.getElementById("secretText")
        .classList.remove("hidden");

    document.getElementById("secret").style.display = "none";
};

// Membuat hati terbang
function createHeart() {

    const heart = document.createElement("div");

    heart.className = "floating-heart";
    heart.innerHTML = ["❤️", "💕", "💗", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (15 + Math.random() * 25) + "px";

    heart.style.animationDuration =
        (3 + Math.random() * 4) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 400);
