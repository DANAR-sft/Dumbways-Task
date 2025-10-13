import express from 'express';
import { Pool } from 'pg';
import flash from 'express-flash';
import session from 'express-session';
import bcrypt from 'bcrypt';
import multer from 'multer';
import path from 'path';
const app = express();
const port = 3000;

// koneksi database
const db = new Pool ({
  user: 'postgres',
  password: 'kerjahalal',
  host: 'localhost',
  port: 5432,
  database: 'personal-web-b63',
  max: 20,
});

// upload gambar
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, './src/assets/uploads')
  },
  filename: function (req, file, cb) {
    cb(null, file.fieldname + Date.now() + path.extname(file.originalname));
  }
})

const upload = multer({ storage: storage })

// kumpulan routing
app.set('view engine', 'hbs')
app.set('views', 'src/views')

app.use('/assets', express.static('src/assets/'))
app.use(express.urlencoded({ extended: false }));
app.use(session({
  secret: 'kunciRahasia',
  resave: false,
  saveUninitialized: true
}));
app.use(flash());

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
});

app.get('/login', login);
app.post('/login', handleLogin);
app.get('/register', register);
app.post('/register', upload.single('picture'), handleRegister);
app.get('/logout', logout);
app.get('/home', home);
app.get('/project', project);
app.post('/project', upload.single('upload_img'), handleProject);
app.get('/detail_project/:id', detail_project);
app.get('/contact', contact);
app.get('/delete/:id', deleteCard);

// halaman login
function login(req, res) {

  res.render('login_index', { message: req.flash('error') });

};

async function handleLogin(req, res) {

  let { login_email, login_password } = req.body;

  const terdaftar = await db.query(`SELECT * FROM users WHERE email='${login_email}'`);

  const isMatchP = await bcrypt.compare( login_password, terdaftar.rows[0].password );

  if(!isMatchP) {
    req.flash('error', 'Password anda salah');
    return res.redirect('/login');
  } else {
    req.session.user = {
    name : terdaftar.rows[0].name,
    email : terdaftar.rows[0].email,
    };
    res.redirect('/home');
  };
  
};

function register(req, res) {

  res.render('register_login', { message: req.flash('error') });

};

async function handleRegister(req, res) {

  let { name, email, password, picture } = req.body;

  const isRegistered = await db.query(`SELECT * FROM users WHERE email='${email}'`);

  if(isRegistered.rows.length > 0) {
    req.flash('error', 'email sudah terdaftar');
    return res.redirect('/register')    
  };

  const hashedPassword = await bcrypt.hash( password, 10 );

  const insert = `INSERT INTO users(email, password, name, picture) VALUES ('${email}', '${hashedPassword}', '${name}', '${req.file.filename}')`;
  const resultI = await db.query(insert);

  res.redirect('/login');

};

function logout(req, res) {

  req.session.destroy();
  res.redirect('/home');

};

// halaman utama

async function home(req, res) {

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {

    const selectP = `SELECT picture FROM users WHERE email='${req.session.user.email}'`;
    const resultSP = await db.query(selectP);

    userSession = { 
      name: req.session.user.name, 
      profile: resultSP.rows[0].picture, 
     };
    afterLogin = 'Sign out';

  } else {
    
    userSession = { name: 'Anonim', profile: 'defaultprofilepicture.png' } ;
    beforeLogin = 'Login';

  };
  
  res.render('index', { userSession, afterLogin, beforeLogin } );
};

async function project(req, res) {

  const select = `SELECT * FROM add_project ORDER BY id DESC`;
  const resultS = await db.query(select);

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {

    const selectP = `SELECT picture FROM users WHERE email='${req.session.user.email}'`;
    const resultSP = await db.query(selectP);

    userSession = { 
      name: req.session.user.name, 
      profile: resultSP.rows[0].picture, 
     };
    afterLogin = 'Sign out';

  } else {
    
    userSession = { name: 'Anonim', profile: 'defaultprofilepicture.png' } ;
    beforeLogin = 'Login';

  };

  res.render('project', { resultS, userSession, afterLogin, beforeLogin });
};

async function handleProject(req, res) {
    
  let { project_name, s_date, e_date, upload_img, desc_project } = req.body;

  const insert = `INSERT INTO add_project(name, start_date, end_date, link_img, desc_project) VALUES ('${project_name}', '${s_date}', '${e_date}', '${req.file.filename}', '${desc_project}')`;
  const resultI = await db.query(insert); 

  res.redirect('/project')
};

async function detail_project(req, res) {

  let {id} = req.params;

  const select = `SELECT * FROM add_project`;
  const resultS = await db.query(select);

  const datadb = resultS.rows;

  const dataid = datadb.find((element) => element.id == id);

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {

    const selectP = `SELECT picture FROM users WHERE email='${req.session.user.email}'`;
    const resultSP = await db.query(selectP);

    userSession = { 
      name: req.session.user.name, 
      profile: resultSP.rows[0].picture, 
     };
    afterLogin = 'Sign out';

  } else {
    
    userSession = { name: 'Anonim', profile: 'defaultprofilepicture.png' } ;
    beforeLogin = 'Login';

  };

  res.render('detail_project', { dataid, userSession, afterLogin, beforeLogin });
};

async function contact(req, res) {

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {

    const selectP = `SELECT picture FROM users WHERE email='${req.session.user.email}'`;
    const resultSP = await db.query(selectP);

    userSession = { 
      name: req.session.user.name, 
      profile: resultSP.rows[0].picture, 
     };
    afterLogin = 'Sign out';

  } else {
    
    userSession = { name: 'Anonim', profile: 'defaultprofilepicture.png' } ;
    beforeLogin = 'Login';

  };

  res.render('contact', { userSession, afterLogin, beforeLogin });
};

async function deleteCard(req, res) {
  
  let { id } = req.params;

  const hapus = `DELETE FROM add_project WHERE id='${id}'`;

  const resultD = await db.query(hapus);

  res.redirect('/project');

}


