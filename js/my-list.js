const addButtons = document.querySelectorAll(".add-button");
const listItems = document.getElementById("list-items");
const listCount = document.getElementById("list-count");
const sendLink = document.getElementById("list-send");
let myList = [];

function showList() {
  listItems.innerHTML = "";

  myList.forEach(function (name) {
    const item = document.createElement("li");
    item.textContent = name;
    listItems.appendChild(item);
  });

  listCount.textContent = myList.length;
  sendLink.hidden = myList.length === 0;
  sendLink.href = "join.html?list=" + encodeURIComponent(myList.join(", ")) + "#contact";
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;

    if (myList.includes(name)) {
      myList = myList.filter(function (item) {
        return item !== name;
      });
      button.textContent = "Add to my list";
      button.classList.remove("added");
    } else {
      myList.push(name);
      button.textContent = "Remove";
      button.classList.add("added");
    }

    showList();
  });
});
