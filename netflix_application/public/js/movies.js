const movies = [
    {
        title: "Chhota Sheru - Adopt Baby Sheru",
        category: "Drama",
        image: "https://ap5.s3.ap-southeast-2.amazonaws.com/drama/sheru1.jpg",
        video: "https://ap5.s3.ap-southeast-2.amazonaws.com/drama/Chhota+Sheru+Adopt+Baby+Sheru+Bhai+-+Sheru+Bhai+Life+Simulator_1080p60.mp4"
    },
    {
        title: "Drama Movie 1",
        category: "Drama",
        image: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1",
        video: ""
    },
    {
        title: "Drama Movie 2",
        category: "Drama",
        image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba",
        video: ""
    },
    {
        title: "Action Movie 1",
        category: "Movies",
        image: "https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c",
        video: ""
    },
    {
        title: "Action Movie 2",
        category: "Movies",
        image: "https://images.unsplash.com/photo-1478720568477-152d9b164e26",
        video: ""
    },
    {
        title: "Web Series 1",
        category: "Web Series",
        image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
        video: ""
    },
    {
        title: "Web Series 2",
        category: "Web Series",
        image: "https://images.unsplash.com/photo-1519608487953-e999c86e7455",
        video: ""
    }
];

function displayMovies(category, containerId) {
    const container = document.getElementById(containerId);

    const filteredMovies = movies.filter(
        movie => movie.category === category
    );

    filteredMovies.forEach(movie => {
        const card = document.createElement("div");
        card.className = "movie-card";

        card.innerHTML = `
            <img src="${movie.image}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <button>Play</button>
        `;

        card.querySelector("button").addEventListener("click", () => {
            playVideo(movie);
        });

        container.appendChild(card);
    });
}

function playVideo(movie) {
    if (!movie.video) {
        alert("Video is not available yet!");
        return;
    }

    const modal = document.getElementById("video-modal");
    const player = document.getElementById("video-player");

    document.getElementById("video-title").textContent = movie.title;

    player.src = movie.video;
    modal.style.display = "block";

    player.play().catch(error => {
        console.log("Playback could not start:", error);
    });
}

function closeVideo() {
    const player = document.getElementById("video-player");

    player.pause();
    player.removeAttribute("src");
    player.load();

    document.getElementById("video-modal").style.display = "none";
}

displayMovies("Drama", "drama-movies");
displayMovies("Movies", "popular-movies");
displayMovies("Web Series", "web-series");
