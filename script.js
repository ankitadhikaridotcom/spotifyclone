let songIndex = 0;
let audioElement = new Audio("sample-15s.mp3");
let masterPlay = document.getElementById("masterPlay");
let myprogressbar = document.getElementById("myprogressbar");
let songItems = Array.from(document.getElementsByClassName("songItems"));
let currentSongName = document.getElementById("currentSongName");

let songs = [
    { songName: "Let Me Love You", filePath: "sample-15s.mp3", coverPath: "pexels-fecundap6-358904/1.jpg" },
    { songName: "Perfect", filePath: "untitled-456601.mp3", coverPath: "pexels-fecundap6-358904/2.jpg" },
    { songName: "Believer", filePath: "magma-prod-2025-sample-142bpm-459102.mp3", coverPath: "pexels-fecundap6-358904/3.jpg" },
    { songName: "Shape of You", filePath: "flute-melody-315241.mp3", coverPath: "pexels-fecundap6-358904/4.jpg" },
    { songName: "Thunder", filePath: "sample-15s.mp3", coverPath: "pexels-fecundap6-358904/5.jpg" }
];

audioElement.addEventListener('ended', () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

masterPlay.addEventListener("click", () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        audioElement.play();
        masterPlay.classList.replace("fa-play", "fa-pause");
    } else {
        audioElement.pause();
        masterPlay.classList.replace("fa-pause", "fa-play");
    }
});

audioElement.addEventListener("timeupdate", () => {
    if (!isNaN(audioElement.duration)) {
        myprogressbar.value = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    }
});

myprogressbar.addEventListener("change", () => {
    audioElement.currentTime = (myprogressbar.value * audioElement.duration) / 100;
});

const makeAllPlays = () => {
    document.querySelectorAll(".songItemPlay").forEach(el => {
        el.classList.replace("fa-pause", "fa-play");
    });
    songItems.forEach(item => item.classList.remove("active"));
};

const scrollToSong = (index) => {
    songItems[index].scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
};

const updateCurrentSongDisplay = () => {
    currentSongName.textContent = songs[songIndex].songName;
};

document.querySelectorAll(".songItemPlay").forEach((element, index) => {
    element.addEventListener("click", (e) => {
        makeAllPlays();
        songIndex = index;
        e.target.classList.replace("fa-play", "fa-pause");
        songItems[songIndex].classList.add("active");
        audioElement.src = songs[songIndex].filePath;
        audioElement.currentTime = 0;
        audioElement.play();
        masterPlay.classList.replace("fa-play", "fa-pause");
        scrollToSong(songIndex);
        updateCurrentSongDisplay();
    });
});

document.getElementById("next").addEventListener("click", () => {
    songIndex = (songIndex + 1) % songs.length;
    playSong();
});

document.getElementById("previous").addEventListener("click", () => {
    songIndex = songIndex - 1 < 0 ? songs.length - 1 : songIndex - 1;
    playSong();
});

function playSong() {
    makeAllPlays();
    audioElement.src = songs[songIndex].filePath;
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.replace("fa-play", "fa-pause");
    document.querySelectorAll(".songItemPlay")[songIndex].classList.replace("fa-play", "fa-pause");
    songItems[songIndex].classList.add("active");
    scrollToSong(songIndex);
    updateCurrentSongDisplay();
}

window.addEventListener('DOMContentLoaded', () => {
    updateCurrentSongDisplay();
});