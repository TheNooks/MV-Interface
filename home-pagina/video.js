console.log("video.js loaded");

// test data: later this will come from the database
// keep these field names the same as your database column names.
const videos = [
    {
        id: 1,
        thumbnail: "https://img.youtube.com/vi/1hHMwLxN6EM/hqdefault.jpg",
        title: "The Power of Habit",
        info: "A book summary of The Power of Habit by Charles Duhigg.",
        views: 12345 + " views",
        duration: "12:34"
    },
    {
        id: 2,
        thumbnail: "https://img.youtube.com/vi/3JZ_D3ELwOQ/hqdefault.jpg",
        title: "Atomic Habits",
        info: "A book summary of Atomic Habits by James Clear.",
        views: 67890 + " views" ,
        duration: "9:45"
    },
    {
        id: 3,
        thumbnail: "https://img.youtube.com/vi/2zNSgSzhBfM/hqdefault.jpg",
        title: "Deep Work",
        info: "A book summary of Deep Work by Cal Newport.",
        views: 54321 + " views" ,
        duration: "15:20"
    },
    {
        id: 4,
        thumbnail: "https://img.youtube.com/vi/5qap5aO4i9A/hqdefault.jpg",
        title: "The 7 Habits of Highly Effective People",   
        info: "A book summary of The 7 Habits of Highly Effective People by Stephen R. Covey.",
        views: 98765 + " views" ,
        duration: "11:10"
    },
    {
        id: 5,
        thumbnail: "https://img.youtube.com/vi/6n3pFFPSlW4/hqdefault.jpg",
        title: "The Subtle Art of Not Giving a F*ck",
        info: "A book summary of The Subtle Art of Not Giving a F*ck by Mark Manson.",
        views: 24680 + " views" ,
        duration: "8:55"
    },
    {
        id: 6,
        thumbnail: "https://img.youtube.com/vi/8SbUC-UaAxE/hqdefault.jpg",
        title: "The Four Agreements",
        info: "A book summary of The Four Agreements by Don Miguel Ruiz.",
        views: 13579 + " views" ,
        duration: "10:30"
    },
    {
        id: 7,
        thumbnail: "https://img.youtube.com/vi/dQw4w9WgXcQ/hqdefault.jpg",
        title: "never gonna give you up",
        info: "a song by rick astley",
        views: 11223 + " views" ,
        duration: "12:45"
    },
    {
        id: 8,
        thumbnail: "https://img.youtube.com/vi/jNQXAC9IVRw/hqdefault.jpg",
        title: "alephants day of a life in the zoo",
        info: "Learn more about elaphants and see a day in the life of one in the zoo.",
        views: 98765 + " views" ,
        duration: "1:15:20"
    },
    {
        id: 9,
        thumbnail: "https://img.youtube.com/vi/9bZkp7q19f0/hqdefault.jpg",
        title: "gangam style",
        info: "k-pop song to dance to.",
        views: 54321 + " views" ,
        duration: "11:10"
    },
    {
        id: 10,
        thumbnail: "https://img.youtube.com/vi/kJQP7kiw5Fk/hqdefault.jpg",
        title: "despacito",
        info: "spanish song.",
        views: 67890 + " views" ,
        duration: "9:45"
    },
    {
        id: 11,
        thumbnail: "https://img.youtube.com/vi/JGwWNGJdvx8/hqdefault.jpg",
        title: "shape of you",
        info: "shape of you by ed sheeran",
        views: 544 + "m views",
        duration: "6:20"
    },
        {
        id: 12,
        thumbnail: "https://img.youtube.com/vi/RgKAFK5djSk/hqdefault.jpg",
        title: "How to build the best sandcastle",
        info: "Tips and tricks for building a sandcastle that survives the tide.",
        views: 600 + " views" ,
        duration: "20:58"
    },
    {
        id: 13,
        thumbnail: "https://img.youtube.com/vi/fJ9rUzIMcZQ/hqdefault.jpg",
        title: "Top 10 scariest rides of 2026",
        info: "A countdown of the most extreme rides around the world.",
        views: 450000 + " views" ,
        duration: "5:49"
    },
    {
        id: 14,
        thumbnail: "https://img.youtube.com/vi/OPf0YbXqDm0/hqdefault.jpg",
        title: "Job simulator playthrough part 3!",
        info: "Part 3 of my playthrough, with some very chaotic moments.",
        views: 10000 + " views" ,
        duration: "1:30:23"
    },
    {
        id: 15,
        thumbnail: "https://img.youtube.com/vi/YQHsXMglC9A/hqdefault.jpg",
        title: "The roses live concert 26",
        info: "Full live concert recording from the 2026 tour.",
        views: 2000000 + " views" ,
        duration: "4:02"
    },
    {
        id: 16,
        thumbnail: "https://img.youtube.com/vi/hT_nvWreIhg/hqdefault.jpg",
        title: "How to animate in blender tutorial",
        info: "A beginner tutorial that walks through your first animation.",
        views: 385000 + " views" ,
        duration: "19:45"
    }
];

// builds one video card from one video object
// this  is the "template": define it once use it for every video
function createCard(video) {
    // the whole card is a link to the video page
    const card = document.createElement("a");
    card.className = "video-card";

    // fixed structure of a card (doesnt have user data inside yet)
    card.innerHTML = `
        <div class="thumb">
            <img class="thumb-img" alt="" loading="lazy">
            <img class="play-button" src="image's/favicon.ico" alt="">
            <span class="duration"></span>
        </div>
        <h3></h3>
        <p></p>
    `;

    //  fill in the user data from the video object. textcontent is safe: it cant inject html code
    card.querySelector(".thumb-img").src = video.thumbnail;
    card.querySelector(".thumb-img").alt = video.title;
    card.querySelector(".duration").textContent = video.duration;
    card.querySelector("h3").textContent = video.title;
    card.querySelector("p").textContent = video.views;

    return card;
}

// clears the grid and adds one card for every video in the list
function showVideos(list) {
    const grid = document.getElementById("video-grid");
    grid.innerHTML = "";
    list.forEach(video => grid.appendChild(createCard(video)));
}

showVideos(videos);

// this code below if for later when the data comes from the database

// async function loadVideos() {
//     try {
//         const response = await fetch("/api/videos");
//         const videos = await response.json();
//         showVideos(videos);
//     } catch (error) {
//         console.error("error while loading videos:", error);
//     }
// }

// loadVideos();