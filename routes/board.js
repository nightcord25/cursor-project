const express = require('express');
const router = express.Router();
const Board = require('../models/Board');

// 게시글 목록 조회
router.get('/', async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const boards = await Board.find()
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    const total = await Board.countDocuments();

    res.json({
      success: true,
      data: boards,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 목록을 불러오는데 실패했습니다.',
      error: error.message
    });
  }
});

// 게시글 상세 조회
router.get('/:id', async (req, res) => {
  try {
    const board = await Board.findById(req.params.id);
    
    if (!board) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }

    // 조회수 증가
    board.views += 1;
    await board.save();

    res.json({
      success: true,
      data: board
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글을 불러오는데 실패했습니다.',
      error: error.message
    });
  }
});

// 게시글 작성
router.post('/', async (req, res) => {
  try {
    const { title, content, author } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        success: false,
        message: '제목과 내용은 필수입니다.'
      });
    }

    const board = new Board({
      title,
      content,
      author: author || '익명'
    });

    const savedBoard = await board.save();

    res.status(201).json({
      success: true,
      message: '게시글이 작성되었습니다.',
      data: savedBoard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 작성에 실패했습니다.',
      error: error.message
    });
  }
});

// 게시글 수정
router.put('/:id', async (req, res) => {
  try {
    const { title, content, author } = req.body;

    const board = await Board.findById(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }

    if (title) board.title = title;
    if (content) board.content = content;
    if (author) board.author = author;

    const updatedBoard = await board.save();

    res.json({
      success: true,
      message: '게시글이 수정되었습니다.',
      data: updatedBoard
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 수정에 실패했습니다.',
      error: error.message
    });
  }
});

// 게시글 삭제
router.delete('/:id', async (req, res) => {
  try {
    const board = await Board.findByIdAndDelete(req.params.id);

    if (!board) {
      return res.status(404).json({
        success: false,
        message: '게시글을 찾을 수 없습니다.'
      });
    }

    res.json({
      success: true,
      message: '게시글이 삭제되었습니다.'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: '게시글 삭제에 실패했습니다.',
      error: error.message
    });
  }
});

module.exports = router;

