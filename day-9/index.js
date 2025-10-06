const express = require('express');
const app = express();
const port = 3000;

app.listen(port, () => {
    console.log(`server anda dimulai di port ${port}`);
});

app.set('view engine', 'hbs');
app.set('views', 'src/views');

app.use('/assets', express.static('src/assets'));
app.use(express.urlencoded({ extended: false }));

app.get('/home', home);
app.get('/project', project);
app.get('/detail_project/:id', detail_project)
app.post('/project', handleDetail);
app.get('/contact', contact);

function home(req, res) {
    res.render('index');
};

function project(req, res) {
    res.render('project', {simpanData});
};

function detail_project(req, res) {
    let {id} = req.params;

    const dataid = simpanData.find((element) => element.id == id);
    console.log(dataid);
    res.render('detail_project', { dataid });
};

function contact(req, res) {
    res.render('contact');
};

let simpanData = [];

function handleDetail(req, res) {
    
    let { project_name, s_date, e_date, link_img, desc_project } = req.body;

    let data = {
        id: Date.now(),
        project: project_name,
        start_date: s_date,
        end_date: e_date,
        image: link_img,
        description: desc_project,
    };
    
    simpanData.push(data);
    res.render('project', { simpanData });
};
