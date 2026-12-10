const place = document.querySelector("#place");

window.addEventListener("click", (event) => {
  console.log(place.contains(event.target));
});