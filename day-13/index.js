import { Pool } from 'pg';
import express from 'express';
import bcrypt from 'bcrypt';
import flash from 'express-flash';
import session from 'express-session';
import cookieParser from 'cookie-parser';
const app = express();
const port = 3000;

app.set('view engine', 'hbs')
app.set('views', 'src/views')

app.use('/assets', express.static('src/assets/'))
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser())
app.use(session({
  secret: 'kunciRahasia',
  resave: false,
  saveUninitialized: true
}));
app.use(flash());

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})

const db = new Pool ({
  user: 'postgres',
  password: 'kerjahalal',
  host: 'localhost',
  port: 5432,
  database: 'personal-web-b63',
  max: 20,
})

app.get('/login', login);
app.post('/login', handlelogin)
app.get('/register', register);
app.post('/register', handleregister)
app.get('/logout', logout);
app.get('/home', home);
app.get('/project', project);
app.get('/detail_project/:id', detail_project)
app.post('/project', handleDetail);
app.get('/contact', contact);

function login(req, res) {
  res.render('login_index', { message: req.flash('error') });
};

async function handlelogin(req, res) {
  let { login_email, login_password } = req.body;

  const terdaftar = await db.query(`SELECT * FROM users WHERE email='${login_email}'`);

  const isMatch = await bcrypt.compare( login_password, terdaftar.rows[0].password );
  console.log(isMatch)

  if(!isMatch) {
    req.flash('error', 'Password atau Email anda salah');
    return res.redirect('/login');
  } else {
    req.session.user = {
    name : terdaftar.rows[0].name,
    };
    res.redirect('/home');
  };

  
};

function register(req, res) {
  res.render('register_login', { message: req.flash('error') });
};

async function handleregister(req, res) {
  let { name, email, password } = req.body;

  const isRegistered = await db.query(`SELECT * FROM users WHERE email='${email}'`);

  if(isRegistered.rows.length > 0) {
    req.flash('error', 'email sudah terdaftar');
    return res.redirect('/register')
  };

  const hashedPassword = await bcrypt.hash( password, 10 );

  const insert = `INSERT INTO users(email, password, name) VALUES ('${email}', '${hashedPassword}', '${name}')`;
  const resultI = await db.query(insert);

  res.redirect('/login');

};

function logout(req, res) {
  req.session.destroy();
  res.redirect('/home');
};

function home(req, res) {
  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {
    userSession = req.session.user.name;
    afterLogin = 'Sign out';
  } else {
    userSession = 'Anonim';
    beforeLogin = 'Login';
  };
  
  res.render('index', { userSession, afterLogin, beforeLogin } );
};

async function project(req, res) {
  const select = `SELECT * FROM public.add_project`;
  const resultS = await db.query(select);

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {
    userSession = req.session.user.name;
    afterLogin = 'Sign out';
  } else {
    userSession = 'Anonim';
    beforeLogin = 'Login';
  };

  res.render('project', { resultS, userSession, afterLogin, beforeLogin });
};

async function detail_project(req, res) {
  let {id} = req.params;

  const select = `SELECT * FROM public.add_project`;
  const resultS = await db.query(select);

  const datadb = resultS.rows;

  const dataid = datadb.find((element) => element.id == id);

  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {
    userSession = req.session.user.name;
    afterLogin = 'Sign out';
  } else {
    userSession = 'Anonim';
    beforeLogin = 'Login';
  };

  res.render('detail_project', { dataid, userSession, afterLogin, beforeLogin });
};

function contact(req, res) {
  let userSession;
  let afterLogin;
  let beforeLogin;

  if(req.session.user) {
    userSession = req.session.user.name;
    afterLogin = 'Sign out';
  } else {
    userSession = 'Anonim';
    beforeLogin = 'Login';
  };

  res.render('contact', { userSession, afterLogin, beforeLogin });
};

async function handleDetail(req, res) {
    
  let { project_name, s_date, e_date, link_img, desc_project } = req.body;

  const insert = `INSERT INTO add_project(name, start_date, end_date, link_img, desc_project) VALUES ('${project_name}', '${s_date}', '${e_date}', '${link_img}', '${desc_project}')`;
  const resultI = await db.query(insert); 

  res.redirect('/project')
};