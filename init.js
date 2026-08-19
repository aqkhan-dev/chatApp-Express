const mongoose = require("mongoose");
const Chat = require("./models/chat.js");

main()
  .then(() => {
    console.log("Mongodb is connected successful");
  })
  .catch((err) => {
    console.log(err);
  });
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/chatApp");
}

let sampleChats = [
  {
    from: "Hassan",
    to: "Bilal",
    message: "Hey, are you free today?",
    created_at: new Date(),
  },
  {
    from: "Bilal",
    to: "Hassan",
    message: "Yes, I am free after 5 PM.",
    created_at: new Date(),
  },
  {
    from: "Ayesha",
    to: "Fatima",
    message: "Did you complete the assignment?",
    created_at: new Date(),
  },
  {
    from: "Fatima",
    to: "Ayesha",
    message: "Yes, I submitted it yesterday.",
    created_at: new Date(),
  },
  {
    from: "Hamza",
    to: "Usman",
    message: "Let's meet at the library.",
    created_at: new Date(),
  },
  {
    from: "Usman",
    to: "Hamza",
    message: "Sure, I will be there at 3 PM.",
    created_at: new Date(),
  },
  {
    from: "Zain",
    to: "Danish",
    message: "Can you send me the notes?",
    created_at: new Date(),
  },
  {
    from: "Danish",
    to: "Zain",
    message: "Sure, I will send them shortly.",
    created_at: new Date(),
  },
  {
    from: "Mariam",
    to: "Sana",
    message: "What are you doing this weekend?",
    created_at: new Date(),
  },
  {
    from: "Sana",
    to: "Mariam",
    message: "I am planning to visit my family.",
    created_at: new Date(),
  },
];

Chat.insertMany(sampleChats);
