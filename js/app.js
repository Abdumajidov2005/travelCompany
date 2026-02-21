const click_play = document.querySelector(".click_play");
const video = document.querySelector("video");

click_play.addEventListener("click", () => {
  if (video.paused) {
    video.play();
    click_play.classList.add("active");
  } else {
    video.pause();
    click_play.classList.remove("active");
  }
});
