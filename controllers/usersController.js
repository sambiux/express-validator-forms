// controllers/usersController.js
const usersStorage = require("../storages/usersStorage");

// This just shows the new stuff we're adding to the existing contents
const { body, validationResult, matchedData } = require("express-validator");

const alphaErr = "must only contain letters.";
const lengthErr = "must be between 1 and 10 characters.";

const validateUser = [
  body("firstName").trim()
    .isAlpha().withMessage(`First name ${alphaErr}`)
    .isLength({ min: 1, max: 10 }).withMessage(`First name ${lengthErr}`),
  body("lastName").trim()
    .isAlpha().withMessage(`Last name ${alphaErr}`)
    .isLength({ min: 1, max: 10 }).withMessage(`Last name ${lengthErr}`),
  body('email')
    .notEmpty().withMessage('El correo electrónico es obligatorio')
    .isEmail().withMessage('Debe ingresar un formato de correo electrónico válido')
    .normalizeEmail(),
  body('age')
    .optional() 
    .isInt({ min: 18, max: 120})
    .withMessage('la edad ingresada debe ser mayor a 18 y menor a 120'),
    body('biography')
    .optional({ checkFalsy: true, nullable: true }) 
    .isLength({ max: 200 }).withMessage('La biografía no puede exceder los 200 caracteres'),
];

exports.usersListGet = (req, res) => {
  res.render("index", {
    title: "User list",
    users: usersStorage.getUsers(),
  });
};

exports.usersCreateGet = (req, res) => {
  res.render("createUser", {
    title: "Create user",
  });
};

exports.getUser = (req, res) =>{
  res.render("getUsers");
}

exports.usersCreatePost = (req, res) => {
  const { firstName, lastName, email, age, biography } = req.body;
  usersStorage.addUser({ firstName, lastName, email, age, biography });
  res.redirect("/");
};

// We can pass an entire array of middleware validations to our controller.


exports.usersCreatePost = [
  validateUser,
  (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("createUser", {
        title: "Create user",
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, biography } = matchedData(req);
    usersStorage.addUser({ firstName, lastName, email, age, biography });
    res.redirect("/");
  }
];

exports.searchGetId = (req, res) => {
  const name = req.query.firstName;
  const users = usersStorage.getUserByName(name);
  if(users.length == 0){
    return res.render("searchUsers", {
      error: "usuario no encontrado",
      user: null
    })
  }
  console.log(users);
  console.log(users.length);
  res.render("searchUsers", {
    users
  })
}  

exports.usersUpdateGet = (req, res) => {
  const user = usersStorage.getUser(req.params.id);
  res.render("updateUser", {
    title: "Update user",
    user: user,
  });
};

exports.usersUpdatePost = [
  validateUser,
  (req, res) => {
    const user = usersStorage.getUser(req.params.id);
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).render("updateUser", {
        title: "Update user",
        user: user,
        errors: errors.array(),
      });
    }
    const { firstName, lastName, email, age, biography} = matchedData(req);
    usersStorage.updateUser(req.params.id, { firstName, lastName, email, age, biography });
    res.redirect("/");
  }
];

exports.usersDeletePost = (req, res) => {
  usersStorage.deleteUser(req.params.id);
  res.redirect("/");
};

