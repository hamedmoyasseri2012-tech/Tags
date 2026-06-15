import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ulEl = document.getElementById("list");
const tagsEl = document.getElementById("count");
const removeBtnEl = document.getElementById("Removebtn");
const inputEl = document.getElementById("inputText");

let tags = [];
const maxTags = 10;

function updateCount() {
  tagsEl.textContent = `${maxTags - tags.length} remaining tags`;
}

function renderTags() {
  ulEl.querySelectorAll(".tag").forEach((li) => li.remove());

  tags
    .slice()
    .reverse()
    .forEach((tag, index) => {
      ulEl.insertAdjacentHTML(
        "afterbegin",
        `
        <li
          class="tag border border-[#dedcde] bg-[#dedcde] flex flex-row rounded-xl gap-2 items-center px-2 py-1 mr-2 mb-2"
        >
          <span>${tag}</span>
          <i class="fa-solid fa-xmark cursor-pointer" data-index="${
            tags.length - 1 - index
          }"></i>
        </li>
        `,
      );
    });

  updateCount();
}

inputEl.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    event.preventDefault();

    let valueIn = inputEl.value.trim();

    if (!valueIn) return;

    if (tags.length >= maxTags) {
      alert("");
      return;
    }

    if (!tags.includes(valueIn)) {
      tags.push(valueIn);
      renderTags();
    }

    inputEl.value = "";
  }
});

ulEl.addEventListener("click", function (event) {
  if (event.target.classList.contains("fa-xmark")) {
    const index = Number(event.target.dataset.index);

    tags.splice(index, 1);

    renderTags();
  }
});

removeBtnEl.addEventListener("click", () => {
  tags = [];
  renderTags();
});

updateCount();
