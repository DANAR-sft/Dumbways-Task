// ambil id dari query string
const urlParams = new URLSearchParams(window.location.search);
const projectId = parseInt(urlParams.get("id"));

// ambil data dari localStorage
const projects = JSON.parse(localStorage.getItem("projects")) || [];

// cari project sesuai id
const project = projects.find((p) => p.id === projectId);

const container = document.getElementById("detail-container");

if (project) {
  const dtl = document.createElement("div");
  dtl.classList.add("dtl");

  dtl.innerHTML = `  
        <div class="dtl-title">
          <h1>${project.title}</h1>
        </div>
        <div class="dtl-mini">
        <div class="dtl-img">
            <img src="${project.image}">
        </div>
        <div class="dtl-desc">
            <h3>Duration</h3>
            <i class="fa-solid fa-calendar-days"></i>
            <p>${project.duration}</p>
            <h3>Description</h3>
            <p>${project.description}</p>
        </div>
        </div>
  `;

  container.appendChild(dtl);
} else {
  container.innerHTML = "<p>Project tidak ditemukan.</p>";
}
