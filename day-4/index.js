const projects = [
  {
    title: "Dumbways Mobile App – 2021",
    image: "/day-4/picture/dumbways_logo.png",
    description: "App build from scratch using React Native and ExpressJS.",
  },
  {
    title: "Dumbways Web App – 2021",
    image: "/day-4/picture/dumbways_logo.png",
    description: "Fullstack web app with authentication and dashboard.",
  },
  {
    title: "Dumbways Backend – 2021",
    image: "/day-4/picture/dumbways_logo.png",
    description: "REST API using ExpressJS and PostgreSQL.",
  },
  {
    title: "Dumbways Dashboard – 2021",
    image: "/day-4/picture/dumbways_logo.png",
    description: "Admin dashboard with charts and role-based access.",
  }
];

const projectList = document.getElementById("glr-project");

projects.forEach((project) => {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${project.image}" alt="${project.title}">
    <div class="card-body">
      <a href="detail.html"><h3>${project.title}</h3></a>
      <p>${project.description}</p>
    </div>
    <div class="card-btn">
      <button onclick="editProject('${project.title}')">Edit</button>
      <button onclick="deleteProject('${project.title}')">Delete</button>
    </div>
  `;

  projectList.appendChild(card);
});

function editProject(title) {
  alert("Edit " + title);
}

function deleteProject(title) {
  alert("Delete " + title);
}