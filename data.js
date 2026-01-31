const projects = [
  "Marriott Hotel – Jaipur",
  "Oppo Manufacturing – Noida",
  "Industrial EPC – UAE",
  "Metro Infra – India"
];

const container = document.querySelector(".projects");
projects.forEach(p => {
  const div = document.createElement("div");
  div.className = "card";
  div.innerText = p;
  container.appendChild(div);
});
