// Updates profile initial to first letter of display name

const res = await fetch("/api/current_user");
const userData = await res.json();
document.querySelector("#profileInitial").textContent =
  userData.username[0].toUpperCase();

document.querySelector("#topProfileInitial").textContent =
  userData.username[0].toUpperCase();

document.querySelector("#Posts-Title").textContent =
  `${userData.username}'s Posts`;

document.querySelector("#exampleModalLabel").textContent =
  `Welcome ${userData.username}!`;
