// test gegevens dit gaat later door de database worden gebracht
const videos = [
    { id: "VIDEO_ID_1", titel: "Titel van de video", info: "Korte informatie hier." },
    { id: "VIDEO_ID_2", titel: "Titel van de tweede video", info: "Korte informatie over de tweede video." },
    { id: "VIDEO_ID_3", titel: "Titel van de derde video", info: "Korte informatie over de derde video." }
];

function maakKaart(video) {
    const kaart = document.createElement("article");
    kaart.className = "video-kaart";

    kaart.innerHTML = `
        <div class="video-wrapper">
            <iframe src="https://www.youtube.com/embed/${video.id}"
                 allowfullscreen loading="lazy"></iframe>

        </div>
        <h3></h3>
        <p></p>
    `;

    kaart.querySelector("h3").textContent = video.titel;
    kaart.querySelector("p").textContent = video.info;

    return kaart;
}

function toonVideos(lijst) {
    const grid = document.getElementById("video-grid");
    grid.innerHTML = "";
    lijst.forEach(video => grid.appendChild(maakKaart(video)));
}

toonVideos(videos);

async function laadVideos() {
    try {
        const antwoord = await fetch("/api/videos");
        const videos = await antwoord.json();
        toonVideos(videos);
    } catch (fout) {
        console.error("Fout bij het laden van videos:", fout);
    }
}

laadVideos();