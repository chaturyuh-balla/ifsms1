const mongoose = require('mongoose');

const uri = 'mongodb://localhost:27017/ifsmsDB'; // Local DB for Compass

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ MongoDB connected successfully'))
.catch(err => console.error('❌ MongoDB connection error:', err));

module.exports = mongoose;
