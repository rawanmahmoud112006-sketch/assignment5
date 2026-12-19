const express = require("express");
const router = express.Router();

const {
  createPost,
  deletePost,
  getPostsDetails,
  getPostsCommentCount,
} = require("../controllers/postController");

router.post("/", createPost);
router.delete("/:postId", deletePost);
router.get("/details", getPostsDetails);
router.get("/comment-count", getPostsCommentCount);

module.exports = router;