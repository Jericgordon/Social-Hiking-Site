// Updates profile initial to first letter of display name

const res = await fetch("/api/current_user");
const userData = await res.json();
document.querySelector("#profileInitial").textContent =
  userData.displayName[0].toUpperCase();
