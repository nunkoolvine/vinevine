document.querySelectorAll('.quick-card, .nav-item, .icon-button, .text-button').forEach((button) => {
  button.addEventListener('click', () => {
    if (button.classList.contains('nav-item')) {
      document.querySelectorAll('.nav-item').forEach((item) => item.classList.remove('active'));
      button.classList.add('active');
    }

    button.animate(
      [{ transform: 'scale(1)' }, { transform: 'scale(0.96)' }, { transform: 'scale(1)' }],
      { duration: 180, easing: 'ease-out' }
    );
  });
});
