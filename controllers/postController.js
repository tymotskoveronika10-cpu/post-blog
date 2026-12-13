const path = require("path");
const Post = require("../models/postModel");

const createPath = (page) =>
  path.join(__dirname, "..", "views", `${page}.ejs`);

const getPosts = (req, res) => {
  Post.find()
    .then((posts) => res.render(createPath("posts"), { posts }))
    .catch((err) => console.log("Finding error!", err));
};

const getAddPost = (req, res) => {
  res.render(createPath("add-post"));
};

const addPost = (req, res) => {
  const { title, description, author } = req.body;
  new Post({ title, description, author })
    .save()
    .then(() => res.redirect("/posts"))
    .catch((err) => console.log("Saving error!", err));
};

const getEditPost = (req, res) => {
  Post.findById(req.params.id)
    .then((post) => res.render(createPath("edit-post"), { post }))
    .catch((err) => console.log("Edit error!", err));
};

const editPost = (req, res) => {
  const { title, description, author } = req.body;
  Post.findByIdAndUpdate(req.params.id, { title, description, author })
    .then(() => res.redirect("/posts"))
    .catch((err) => console.log("Update error!", err));
};

const deletePost = (req, res) => {
  Post.findByIdAndDelete(req.params.id)
    .then(() => res.redirect("/posts"))
    .catch((err) => console.log("Delete error!", err));
};

module.exports = {
  getPosts,
  getAddPost,
  addPost,
  getEditPost,
  editPost,
  deletePost,
};