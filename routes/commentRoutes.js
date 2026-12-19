const express = require("express");
const router = express.Router();

const {
  createComments,
  updateComment,
  findOrCreateComment,
  searchComments,
  getNewestComments,
  getCommentDetails,
} = require("../controllers/commentController");

router.post("/", createComments);
router.patch("/:commentId", updateComment);
router.post("/find-or-create", findOrCreateComment);
router.get("/search", searchComments);
router.get("/newest/:postId", getNewestComments);
router.get("/details/:id", getCommentDetails);

module.exports = router;