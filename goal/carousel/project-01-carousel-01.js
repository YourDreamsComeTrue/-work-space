window.CAROUSEL_CONFIG = {
    id: "project-01-carousel-01",
    backgroundMusic: "assets/sounds/background.mp3",
    autoDelayMs: 10000,
    slides: Array.from({ length: 20 }, (_, index) => {
        const num = String(index + 1).padStart(2, "0"); // 01 حتى 20
        return {
            image: `assets/images/p01-c01-i${num}.jpg`,
            audio: `assets/sounds/p01-c01-s${num}.mp3`
        };
    })
};

