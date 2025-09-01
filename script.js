// Video Play/Pause toggle
let player;
const playButton = document.getElementById("playButton");
const videoContainer = document.querySelector(".video-container");

function onYouTubeIframeAPIReady() {
  player = new YT.Player('promoVideo', {
    events: {
      'onStateChange': onPlayerStateChange
    }
  });
}

// Toggle play/pause when clicking video container OR play button
videoContainer.addEventListener("click", () => {
  if (player.getPlayerState() === YT.PlayerState.PLAYING) {
    player.pauseVideo();
  } else {
    player.playVideo();
  }
});

function onPlayerStateChange(event) {
  if (event.data === YT.PlayerState.PAUSED || event.data === YT.PlayerState.ENDED) {
    playButton.classList.remove("hidden"); // show play button
  }
  if (event.data === YT.PlayerState.PLAYING) {
    playButton.classList.add("hidden"); // hide play button
  }
}




// Testimonials Slider
let currentIndex = 0;
const testimonials = document.querySelectorAll(".testimonial");
const dots = document.querySelectorAll(".dot");

function showTestimonial(index) {
  testimonials.forEach((t, i) => {
    t.classList.remove("active");
    dots[i].classList.remove("active");
  });
  testimonials[index].classList.add("active");
  dots[index].classList.add("active");
  currentIndex = index;
}

// Auto-slide every 5s
setInterval(() => {
  let nextIndex = (currentIndex + 1) % testimonials.length;
  showTestimonial(nextIndex);
}, 5000);

// Dot navigation
dots.forEach((dot, i) => {
  dot.addEventListener("click", () => {
    showTestimonial(i);
  });
});

// Contact Form + Modal
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const modal = document.getElementById("successModal");
  const closeBtn = document.querySelector(".close");

  // Show modal when form is submitted
  form.addEventListener("submit", function(e) {
    e.preventDefault(); // prevent real submission
    modal.style.display = "flex"; // show modal
    form.reset(); // clear inputs
  });

  // Close modal when clicking X
  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  // Close modal when clicking outside content
  window.addEventListener("click", (e) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});



