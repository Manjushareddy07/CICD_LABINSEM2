const mongoose = require('mongoose');
const QuizSchema = new mongoose.Schema({
  title: String,
  questions: [{
    text: String,
    choices: [String],
    answer: Number
  }],
});
const Quiz = mongoose.model('Quiz', QuizSchema);
const uri = process.env.MONGODB_URI || 'mongodb://localhost:27017/quizdb';
mongoose.connect(uri).then(async () => {
  await Quiz.deleteMany({});
  await Quiz.create({ title: 'Sample Quiz', questions: [
    { text: '2+2?', choices: ['1','2','3','4'], answer: 3 }
  ]});
  console.log('Seeded'); process.exit(0);
}).catch(e=>console.error(e));
