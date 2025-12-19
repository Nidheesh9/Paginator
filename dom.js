// Paginator
const pages = document.querySelector(".pages");
const pageCount = document.querySelector("#page-count");
const siblings = document.querySelector("#siblings");

let value = 1;
let noOfpages = 6;
let noOfSiblings = 0;

function colorGray(spanTags, i) {
  spanTags.forEach((ele) => {
    ele.style.backgroundColor = "white";
  });
  spanTags[i].style.backgroundColor = "gray";
}

function navigatePages() {
  const spanTags = pages.querySelectorAll("span");
  if (noOfpages != 6) {
    const val = Number(value);
    const spanLength = spanTags.length;
    spanTags[0].textContent = 1;
    spanTags[1].textContent = "...";
    spanTags[1].classList.add("major-left");
    spanTags[spanLength - 2].textContent = "...";
    spanTags[spanLength - 2].classList.add("major-right");
    spanTags[spanLength - 1].textContent = noOfpages;

    if (val - 1 < 4 + noOfSiblings) {
      for (let i = 1; i < 5 + 2 * noOfSiblings && i < noOfpages; i++) {
        spanTags[i].textContent = i + 1;
      }
    }
    if (noOfpages - val < 4 + noOfSiblings) {
      for (let i = 1; i < 5 + 2 * noOfSiblings && i < noOfpages; i++) {
        spanTags[spanLength - i - 1].textContent = noOfpages - i;
      }
    } else if (
      val - 1 >= 4 + noOfSiblings &&
      noOfpages - val >= 4 + noOfSiblings
    ) {
      let increment = -1 * (noOfSiblings + 1);
      for (let index = 2; index < spanLength - 2; index++) {
        spanTags[index].textContent = val + increment++;
      }
    }
  }
  colorGray(
    spanTags,
    [...spanTags].findIndex((span) => span.textContent == value)
  );
}

document.querySelector(".leftArrow").addEventListener("click", () => {
  if (value !== 1) {
    value--;
    navigatePages();
  }
});

document.querySelector(".rightArrow").addEventListener("click", () => {
  if (value !== noOfpages) {
    value++;
    navigatePages();
  }
});

function handleChange() {
  let totalSpanTags = "";
  // let totalIteration = noOfpages > 6 ? 7 : 6;
  totalIteration = 7 + 2 * noOfSiblings;
  for (let count = 1; count <= totalIteration && count <= noOfpages; count++) {
    totalSpanTags += `<span>${count}</span>`;
  }
  pages.innerHTML = totalSpanTags;
  value = noOfpages > value ? value : noOfpages;
  navigatePages();
}

handleChange();

pageCount.addEventListener("change", (e) => {
  noOfpages = Number(e.target.value);
  handleChange();
});

siblings.addEventListener("change", (e) => {
  noOfSiblings = Number(e.target.value - 1);
  if (noOfpages <= 6) {
    return;
  }
  handleChange();
});

pages.addEventListener("click", (e) => {
  if (e.target.classList[0] === "pages") {
    return;
  }
  if (
    e.target.textContent === "..." &&
    e.target.classList.contains("major-right")
  ) {
    value = Number(value);
    value = Math.min(noOfpages, value + 5);
  } else if (
    e.target.textContent === "..." &&
    e.target.classList.contains("major-left")
  ) {
    value = Math.max(value - 5, 1);
  } else {
    value = Number(e.target.textContent);
  }
  navigatePages();
});
