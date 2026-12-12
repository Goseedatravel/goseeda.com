'use strict';

document.querySelectorAll('.ugc-play[data-video-id]').forEach((button) => {
  const id = button.dataset.videoId;
  if (!/^[\w-]{11}$/.test(id)) return;

  button.hidden = false;
  button.addEventListener('click', () => {
    const frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1';
    frame.title = button.dataset.videoTitle || 'Goseeda portfolio video';
    frame.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    frame.allowFullscreen = true;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    button.parentElement.replaceChildren(frame);
    frame.focus();
  }, { once: true });
});
