
const express = require('express');
const aiRoutes = require('./routes/ai.routes');
const authRoutes = require('./routes/auth.routes');
const cors = require('cors');
const reviewRoutes = require("./routes/review.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send("hello");
});

app.use('/ai', aiRoutes);
app.use('/api/auth', authRoutes);
app.use("/api/reviews", reviewRoutes);

module.exports = app;
