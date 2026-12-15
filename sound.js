const audioContext = new (window.AudioContext || window.webkitAudioContext)();

let soundEnabled = localStorage.getItem("bloomSoundEnabled") !== "false";

function playBubble() {
    if (!soundEnabled) return;

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    const now = audioContext.currentTime;

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = "sine";

    // Soft bubble beginning
    oscillator.frequency.setValueAtTime(175, now);
    oscillator.frequency.exponentialRampToValueAtTime(125, now + 0.10);

    // Gentle upward PUHUUP finish
    oscillator.frequency.exponentialRampToValueAtTime(340, now + 0.28);
    oscillator.frequency.exponentialRampToValueAtTime(250, now + 0.43);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.28, now + 0.025);
    gain.gain.setValueAtTime(0.22, now + 0.15);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.46);

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start(now);
    oscillator.stop(now + 0.47);
}
function playSparkle() {
    if (!soundEnabled) return;

    if (audioContext.state === "suspended") {
        audioContext.resume();
    }

    [880, 1175, 1568].forEach((frequency, index) => {
        const oscillator = audioContext.createOscillator();
        const gain = audioContext.createGain();

        const startTime = audioContext.currentTime + index * 0.09;

        oscillator.type = "sine";
        oscillator.frequency.value = frequency;

        gain.gain.setValueAtTime(0.12, startTime);
        gain.gain.exponentialRampToValueAtTime(
            0.0001,
            startTime + 0.25
        );

        oscillator.connect(gain);
        gain.connect(audioContext.destination);

        oscillator.start(startTime);
        oscillator.stop(startTime + 0.26);
    });
}

document.addEventListener("pointerdown", playBubble);

window.bloomSound = {
    toggle() {
        soundEnabled = !soundEnabled;
        localStorage.setItem("bloomSoundEnabled", soundEnabled);
        return soundEnabled;
    },
    sparkle: playSparkle
};