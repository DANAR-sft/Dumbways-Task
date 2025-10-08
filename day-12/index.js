import express from 'express';
const app = express();
const port = 3000;
import { Pool } from 'pg'

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
 
const db = new Pool({
  user: 'postgres',
  password: 'kerjahalal',
  host: 'localhost',
  port: 5432,
  database: 'personal-web-b63',
  max: 20,
});

db.connect();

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

async function project(req, res) {
    const select = `SELECT * FROM public.add_project`;
    const resultS = await db.query(select);

    res.render('project', { resultS });
};

async function detail_project(req, res) {
    let {id} = req.params;

    const select = `SELECT * FROM public.add_project`;
    const resultS = await db.query(select);

    const datadb = resultS.rows;

    const dataid = datadb.find((element) => element.id == id);

    res.render('detail_project', { dataid });
};

function contact(req, res) {
    res.render('contact');
};

async function handleDetail(req, res) {
    
    let { project_name, s_date, e_date, link_img, desc_project } = req.body;

    console.log(data.project);

    const insert = `INSERT INTO add_project(name, start_date, end_date, link_img, desc_project) VALUES ('${project_name}', '${s_date}', '${e_date}', '${link_img}', '${desc_project}')`;
    const resultI = await db.query(insert); 

    const select = `SELECT * FROM public.add_project`;
    const resultS = await db.query(select);

    res.render('project', { resultS });
};


