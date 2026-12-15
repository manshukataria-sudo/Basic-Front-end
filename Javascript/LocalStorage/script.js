const uname = document.getElementById("username");
const button = document.getElementById("submit-username");
const info = document.querySelector("p");

button.addEventListener("click", () => {
  info.innerText = `My name is ${uname.value}`;
  localStorage.setItem("name", uname.value);

  console.log(localStorage.getItem("name"))
  localStorage.clear()
});
