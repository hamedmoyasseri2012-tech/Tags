import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";

const ulEl = document.getElementById("list");
const tagsEl = document.getElementById("count");
const removeBtnEl = document.getElementById("removebtn");
const inputEl = document.getElementById("inputText");
// const tagsEl = document.getElementById("tags");

let tags = [];

console.log(ulEl);
console.log(tagsEl);
console.log(removeBtnEl);

ulEl.addEventListener("keydown", function (event) {
  let valueIn = inputEl.value;

  if (event.key === "Enter") {
    tags.push(valueIn);
    console.log(tags);

    // console.log(valueIn);
    // console.log("to Press Enter");

    ulEl.querySelectorAll(".tag").forEach((li) => {
      li.remove;
    });

    tags.forEach((tag) => {
      //   tags.innerHTML += "";

      ulEl.innerHTML += `
      <li class ="tag
       border border-[#dedcde] bg-[#dedcde] flex flex-wrap flex-row rounded-xl gap-2 items-center justify-center pl-2 pt-2 text-center  " >
      <span class = "text-center items-center ">${tag}</span>
      <i class="fa-solid fa-xmark" onclick="remove(this, '')" id="del">
      </i>
      </li>
      `;
    });

    // valueIn = data.innerHTML;
  }
});

// ${
//     let delEl== document.getElementById("del");

//     delEl.addEventListener("click", () => {
//   valueIn = "";
// })}
