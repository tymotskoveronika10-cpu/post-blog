const express = require("express");
const router = express.Router();
const controller = require("../controllers/postController");

router.get("/", (req, res) => res.redirect("/posts"));
router.get("/posts", controller.getPosts);
router.get("/add-post", controller.getAddPost);
router.post("/add-post", controller.addPost);
router.get("/edit-post/:id", controller.getEditPost);
router.post("/edit-post/:id", controller.editPost);
router.post("/delete-post/:id", controller.deletePost);

module.exports = router;