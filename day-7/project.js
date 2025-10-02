const action = document.getElementById("f-action");
const project_name = document.getElementById("project-name");
const sdate = document.getElementById("s-date");
const edate = document.getElementById("e-date");
const desc = document.getElementById("desc-form");
const img = document.getElementById("link-img");

// ambil data awal dari localStorage
let projects = JSON.parse(localStorage.getItem("projects")) || [];

// render ulang project yang sudah ada di localStorage
function renderProjects() {
  const projectList = document.getElementById("glr-project");

  // gunakan map untuk membentuk array of string HTML
  const cardsHTML = projects.map((project) => {
    return `
      <div class="card">
        <img src="${project.image}" alt="${project.title}">
        <div class="card-body">
          <a href="detail-project.html?id=${project.id}" target="_blank" id="detail_prj">
            <h3>${project.title}</h3>
          </a>
          <p>${project.description}</p>
        </div>
        <div class="card-btn">
          <button onclick="editProject(${project.id})">Edit</button>
          <button onclick="deleteProject(${project.id})">Delete</button>
        </div>
      </div>
    `;
  }).join(""); // gabung semua hasil map jadi string tunggal

  projectList.innerHTML = cardsHTML;
}

// form submit
action.addEventListener("submit", function (event) {
  event.preventDefault();

  const title_project = project_name.value;
  const desc_project = desc.value;
  const img_project = img.value;

  const copy_projects = {
    id: Date.now(),
    title: title_project,
    image: img_project,
    description: desc_project,
    duration: sdate.value + " - " + edate.value,
  };

  projects.push(copy_projects);

  // simpan ke localStorage
  localStorage.setItem("projects", JSON.stringify(projects));

  renderProjects();
});

// edit
function editProject(id) {
  alert("Edit project id: " + id);
}

// delete
function deleteProject(id) {
  projects = projects.filter((p) => p.id !== id);
  localStorage.setItem("projects", JSON.stringify(projects));
  renderProjects();
}

// render pertama kali
renderProjects();