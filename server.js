const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const boardRoutes = require('./routes/board');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// MongoDB 연결
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://mongo:27017/boarddb';

mongoose.connect(MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => {
  console.log('MongoDB 연결 성공');
})
.catch((err) => {
  console.error('MongoDB 연결 실패:', err);
});

// Routes
app.use('/api/boards', boardRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', message: '서버가 정상적으로 실행 중입니다.' });
});

// 루트 경로
app.get('/', (req, res) => {
  res.json({ 
    message: '게시판 API 서버',
    endpoints: {
      health: '/health',
      boards: '/api/boards'
    }
  });
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`서버가 포트 ${PORT}에서 실행 중입니다.`);
});

