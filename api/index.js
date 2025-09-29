const express = require('express');
const cors = require('cors');

const app = express();

// 中间件
app.use(cors());
app.use(express.json());

// 健康检查接口
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'API服务正常运行',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// 根路径
app.get('/', (req, res) => {
  res.json({
    message: '中草药材笔记小程序后端API',
    version: '1.0.0'
  });
});

// 药材相关接口
app.get('/api/herbs', (req, res) => {
  res.json({
    success: true,
    message: '药材列表接口',
    data: [
      {
        _id: 'sample_1',
        name: '人参',
        category: '补气药',
        description: '大补元气，复脉固脱，补脾益肺，生津养血，安神益智',
        properties: '甘、微苦，微温',
        meridians: '归脾、肺、心、肾经',
        dosage: '3-9g，另煎兑服',
        tags: ['补气', '安神', '生津']
      },
      {
        _id: 'sample_2',
        name: '黄芪',
        category: '补气药',
        description: '补气升阳，固表止汗，利水消肿，生津养血，行滞通痹',
        properties: '甘，微温',
        meridians: '归肺、脾经',
        dosage: '9-30g',
        tags: ['补气', '升阳', '固表']
      }
    ],
    total: 2
  });
});

// 药材分类接口
app.get('/api/herbs/categories/list', (req, res) => {
  res.json({
    success: true,
    message: '分类列表接口',
    data: [
      '补气药',
      '补血药',
      '补阴药',
      '补阳药',
      '清热药',
      '解表药',
      '泻下药',
      '祛风湿药',
      '化湿药',
      '利水渗湿药'
    ]
  });
});

// 用户相关接口
app.get('/api/users/profile', (req, res) => {
  res.json({
    success: true,
    message: '用户信息接口',
    data: {
      id: 'user_1',
      nickname: '测试用户',
      role: 'user'
    }
  });
});

// 笔记相关接口
app.get('/api/notes', (req, res) => {
  res.json({
    success: true,
    message: '笔记列表接口',
    data: [],
    total: 0
  });
});

// 404 处理
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'API接口不存在',
    path: req.originalUrl,
    availableEndpoints: [
      'GET /api/health',
      'GET /api/herbs',
      'GET /api/herbs/categories/list',
      'GET /api/users/profile',
      'GET /api/notes'
    ]
  });
});

module.exports = app;