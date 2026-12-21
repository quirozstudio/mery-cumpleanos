(function () {
  const video = document.querySelector('#gift-video');
  const fullscreenButton = document.querySelector('#gift-fullscreen');

  if (!video || !fullscreenButton) return;

  fullscreenButton.addEventListener('click', async () => {
    try {
      if (video.requestFullscreen) {
        await video.requestFullscreen();
      } else if (video.webkitEnterFullscreen) {
        video.webkitEnterFullscreen();
      }
    } catch (error) {
      // The native controls still provide fullscreen on browsers that block script fullscreen.
    }
  });
})();
