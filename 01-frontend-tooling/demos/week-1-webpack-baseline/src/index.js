const { message } = require("./message");

const messageNode = document.querySelector("#message");
const button = document.querySelector("#increment");

let count = 0;

messageNode.textContent = message;
button.addEventListener("click", () => {
  count += 1;
  button.textContent = `Count: ${count}`;
});
