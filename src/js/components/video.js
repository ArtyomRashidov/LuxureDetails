function playVideo() {
  let video = document.querySelector('.video-src');
  let button = document.querySelector('.video__button');
  let isActive = false;

  function togglePlay() {
      if (video.paused) {
        video.play();
        button.classList.add('active');
      } else {
        video.pause();
        button.classList.remove('active');
      }
  }

  video.addEventListener('click', togglePlay)
  button.addEventListener('click', togglePlay)

  video.addEventListener('ended', () => {
    button.classList.remove('active');
    video.currentTime = 0
  })



}
export default playVideo