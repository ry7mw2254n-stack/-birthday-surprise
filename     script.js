window.addEventListener("load", () => {
    setTimeout(() => {
        const loading = document.getElementById("loading");
        if (loading) {
            loading.style.display = "none";
        }
    }, 5000);
});

// ❤️ Floating Hearts
function createHeart() {
    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "🤍";

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (15 + Math.random() * 20) + "px";
    heart.style.animationDuration = (4 + Math.random() * 3) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 7000);
}

setInterval(createHeart, 350);

// ✨ Golden Sparkles
function sparkle() {
    const star = document.createElement("div");

    star.innerHTML = "✨";
    star.style.position = "fixed";
    star.style.left = Math.random() * 100 + "vw";
    star.style.top = Math.random() * 100 + "vh";
    star.style.fontSize = (10 + Math.random() * 15) + "px";
    star.style.pointerEvents = "none";

    document.body.appendChild(star);

    setTimeout(() => {
        star.remove();
    }, 1500);
}

setInterval(sparkle, 500);

// 📸 Smooth fade-in for images
const images = document.querySelectorAll(".photo img");

images.forEach(img => {
    img.style.opacity = "0";
    img.style.transition = "1.5s";

    setTimeout(() => {
        img.style.opacity = "1";
    }, 800);
});