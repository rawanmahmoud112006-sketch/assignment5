const { Comment, User, Post } = require("../models/associations");
const {Op} = require("sequelize");

const createComments = async (req, res) => {
  try {
    const comments = await Comment.bulkCreate(req.body);

    res.status(201).json({
      message: "Comments created successfully",
      comments,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const updateComment = async (req, res) => {
  try {
    const { commentId } = req.params;
    const { userId, content } = req.body;

    const comment = await Comment.findByPk(commentId);

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    if (comment.userId !== Number(userId)) {
      return res.status(403).json({
        message: "You are not the owner of this comment",
      });
    }

    await comment.update({ content });

    res.status(200).json({
      message: "Comment updated successfully",
      comment,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const findOrCreateComment = async (req, res) => {
  try {
    const { content, postId, userId } = req.body;

    const [comment, created] = await Comment.findOrCreate({
      where: {
        content,
        postId,
        userId,
      },
      defaults: {
        content,
        postId,
        userId,
      },
    });

    res.status(created ? 201 : 200).json({
      message: created ? "Comment created" : "Comment already exists",
      comment,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

const searchComments = async (req, res) => {
  try {
    const { word } = req.query;


    const comments = await Comment.findAndCountAll({
      where: {
        content: {
          [Op.like]: `%${word}%`,
        },
      },
    });

    res.status(200).json({
      count: comments.count,
      comments: comments.rows,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getNewestComments = async (req, res) => {
  try {
    const { postId } = req.params;

    const comments = await Comment.findAll({
      where: { postId },
      order: [["createdAt", "DESC"]],
      limit: 3,
    });

    res.status(200).json(comments);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const getCommentDetails = async (req, res) => {
  try {
    const { id } = req.params;

    const comment = await Comment.findByPk(id, {
      include: [
        {
          model: User,
          as: "user",
          attributes: ["id", "name", "email"],
        },
        {
          model: Post,
          as: "post",
          attributes: ["id", "title", "content"],
        },
      ],
    });

    if (!comment) {
      return res.status(404).json({
        message: "Comment not found",
      });
    }

    res.status(200).json(comment);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = { createComments, updateComment, findOrCreateComment, searchComments, getNewestComments, getCommentDetails };