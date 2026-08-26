// Nikkah Invitation — open interaction
// Tapping the seal (or the closed card) unfolds the two door panels
// and fades in the invitation content underneath. Simple, elegant,
// no external dependencies.

document.addEventListener('DOMContentLoaded', function () {
  const stage = document.getElementById('stage');
  const seal = document.getElementById('seal');

  function openCard() {
    if (stage.classList.contains('open')) return;
    stage.classList.add('open');
  }

  seal.addEventListener('click', openCard);

  stage.addEventListener('click', function () {
    if (!stage.classList.contains('open')) openCard();
  });
});
