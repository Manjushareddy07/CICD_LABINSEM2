const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizdb';
mongoose.connect(mongoUri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(()=>console.log('Mongo connected'))
  .catch(err => console.error('Mongo connect error', err));

const QuizSchema = new mongoose.Schema({
  title: String,
  questions: [{
    text: String,
    choices: [String],
    answer: Number
  }],
  createdAt: { type: Date, default: Date.now }
});
const Quiz = mongoose.model('Quiz', QuizSchema);

// Basic API
app.get('/api/health', (req, res) => res.json({ ok: true }));

app.get('/api/quizzes', async (req, res) => {
  const q = await Quiz.find().limit(100).lean();
  res.json(q);
});

app.post('/api/quizzes', async (req, res) => {
  const { title, questions } = req.body;
  const quiz = new Quiz({ title, questions });
  await quiz.save();
  res.status(201).json(quiz);
});

app.get('/api/quizzes/:id', async (req, res) => {
  const quiz = await Quiz.findById(req.params.id).lean();
  if (!quiz) return res.status(404).json({ error: 'Not found' });
  res.json(quiz);
});

app.delete('/api/quizzes/:id', async (req, res) => {
  await Quiz.findByIdAndDelete(req.params.id);
  res.json({ ok: true });
});

app.put('/api/quizzes/:id', async (req, res) => {
  const updated = await Quiz.findByIdAndUpdate(req.params.id, req.body, { new: true }).lean();
  res.json(updated);
});

const port = process.env.PORT || 4000;
app.listen(port, ()=>console.log('Backend running on', port));
