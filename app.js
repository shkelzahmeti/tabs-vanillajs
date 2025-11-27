const btnsEl = document.querySelectorAll(".tab-btn");
const aboutEl = document.querySelector(".about");
const articlesEl = document.querySelectorAll(".content");

aboutEl.addEventListener("click", function (e) {
  const dataId = e.target.dataset.id;
  if (!dataId) return;

  // remove active from other buttons
  btnsEl.forEach((btn) => {
    btn.classList.remove("active");
  });
  e.target.classList.add("active");

  // hide other articles
  articlesEl.forEach(function (article) {
    article.classList.remove("active");
  });
  const element = document.getElementById(dataId);
  element.classList.add("active");
});
