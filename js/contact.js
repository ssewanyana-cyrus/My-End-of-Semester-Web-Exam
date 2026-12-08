const message = document.getElementById("message");
const count = document.getElementById("count");

message.addEventListener("input", function () {
  count.textContent = message.value.length + " / 300";
});

const chosen = new URLSearchParams(window.location.search).get("list");

if (chosen) {
  message.value = "I would like to attend: " + chosen;
  count.textContent = message.value.length + " / 300";
}
