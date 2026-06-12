const mongoose = require("mongoose");

const dbConnect = async () => {
  try {
    const connect = await mongoose.connect(process.env.MONGO_URI);
    console.log("DB 연결 성공");
  } catch (err) {
    console.log(err);
  }
};

module.exports = dbConnect;