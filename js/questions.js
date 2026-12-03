/*
Student Names: Zulfaruly Ali, Abay Isatay, Kazi Akhmed
Student IDs: 240116046, 240116017, 240116065
Course: PED 379 — Web Programming
Section: [Section number]
Assignment: Midterm 2 Project
*/
"use strict";

// Quiz questions and explanations
// The first choice is 0, the second choice is 1, and so on.
const chambers = {
  code: {
    name: "Code Chamber",
    topic: "computer science",
    questions: [
      {
        prompt: "What does a variable do in a computer program?",
        options: [
          "Stores a value a program can use",
          "Turns off the computer",
          "Changes the screen brightness",
          "Deletes every file"
        ],
        answer: 0,
        explanation: "A variable gives a value a name so the program can refer to it later."
      },

      {
        prompt: "What is an algorithm?",
        options: [
          "A type of monitor",
          "A step-by-step method for solving a problem",
          "An error message",
          "A password"
        ],
        answer: 1,
        explanation: "An algorithm gives a sequence of steps for achieving a result."
      },

      {
        prompt: "Which structure repeats a block of code?",
        options: [
          "A variable",
          "A comment",
          "A loop",
          "An image"
        ],
        answer: 2,
        explanation: "A loop runs the same block again while its condition is met or for each item."
      },

      {
        prompt: "What does debugging mean?",
        options: [
          "Moving an image",
          "Choosing a font",
          "Buying a faster computer",
          "Finding and fixing problems in code"
        ],
        answer: 3,
        explanation: "Debugging starts with reproducing a problem and tracing its cause."
      },

      {
        prompt: "Which values can a Boolean represent?",
        options: [
          "True or false",
          "Any positive number",
          "Only text",
          "Only a date"
        ],
        answer: 0,
        explanation: "A Boolean represents one of two logical states, true or false."
      }
    ]
  },

  number: {
    name: "Number Vault",
    topic: "mathematics",
    questions: [
      {
        prompt: "What is the next number in the pattern 3, 6, 12, 24?",
        options: [
          "36",
          "48",
          "30",
          "42"
        ],
        answer: 1,
        explanation: "Each number is twice the previous number, so 24 × 2 = 48."
      },

      {
        prompt: "What is 25% of 80?",
        options: [
          "10",
          "15",
          "20",
          "25"
        ],
        answer: 2,
        explanation: "Twenty-five percent is one quarter, and 80 ÷ 4 = 20."
      },

      {
        prompt: "What is the median of 2, 4, 9, 12 and 25?",
        options: [
          "4",
          "12",
          "25",
          "9"
        ],
        answer: 3,
        explanation: "The median is the middle value in a sorted list. Here it is the third value."
      },

      {
        prompt: "If 3x + 4 = 19, what is x?",
        options: [
          "5",
          "3",
          "7",
          "15"
        ],
        answer: 0,
        explanation: "Subtract 4 to get 3x = 15, then divide both sides by 3."
      },

      {
        prompt: "What is the chance of rolling an even number on a fair six-sided die?",
        options: [
          "1/3",
          "1/2",
          "2/3",
          "1/6"
        ],
        answer: 1,
        explanation: "Three of the six faces are even, so the probability is 3/6 = 1/2."
      }
    ]
  },

  element: {
    name: "Element Lab",
    topic: "general science",
    questions: [
      {
        prompt: "What process turns liquid water into water vapor?",
        options: [
          "Freezing",
          "Condensation",
          "Evaporation",
          "Melting"
        ],
        answer: 2,
        explanation: "During evaporation, molecules escape from the surface of a liquid into the air."
      },

      {
        prompt: "Which gas do plants take in during photosynthesis?",
        options: [
          "Oxygen",
          "Helium",
          "Nitrogen",
          "Carbon dioxide"
        ],
        answer: 3,
        explanation: "Plants use carbon dioxide, water and light energy to make sugars."
      },

      {
        prompt: "What keeps the Moon in orbit around Earth?",
        options: [
          "Gravity",
          "Sound",
          "Friction",
          "Magnetism alone"
        ],
        answer: 0,
        explanation: "Earth’s gravity continually pulls the Moon toward Earth, bending its path into an orbit."
      },

      {
        prompt: "What is the smallest unit that retains the identity of a chemical element?",
        options: [
          "A cell",
          "An atom",
          "A tissue",
          "A crystal"
        ],
        answer: 1,
        explanation: "An atom’s proton count determines which element it belongs to."
      },

      {
        prompt: "Which material is the best electrical conductor among these choices?",
        options: [
          "Dry wood",
          "Glass",
          "Copper",
          "Rubber"
        ],
        answer: 2,
        explanation: "Copper’s mobile electrons make it a good conductor. That is why it is widely used in wiring."
      }
    ]
  },

  time: {
    name: "Time Archive",
    topic: "world history",
    questions: [
      {
        prompt: "Which source provides firsthand evidence about a historical event?",
        options: [
          "A textbook written later",
          "A modern film about the event",
          "An encyclopedia entry",
          "A diary by a witness at the time"
        ],
        answer: 3,
        explanation: "A witness’s diary is a primary source because it was written by someone who experienced the event."
      },

      {
        prompt: "What did the Silk Roads primarily connect?",
        options: [
          "Trade and cultural networks across Eurasia",
          "Only cities in ancient Greece",
          "Only ports in the Atlantic",
          "A single modern railroad"
        ],
        answer: 0,
        explanation: "The Silk Roads linked regions of Eurasia and enabled exchanges of goods, ideas and technologies."
      },

      {
        prompt: "Which came first?",
        options: [
          "The first successful powered airplane flight",
          "The development of writing in Mesopotamia",
          "The first Moon landing",
          "The invention of the World Wide Web"
        ],
        answer: 1,
        explanation: "Writing emerged in Mesopotamia thousands of years before the other events."
      },

      {
        prompt: "What does it mean to corroborate a historical account?",
        options: [
          "Rewrite it in the present tense",
          "Treat it as complete on its own",
          "Check it against other evidence",
          "Sort its words alphabetically"
        ],
        answer: 2,
        explanation: "Independent sources can support, complicate or challenge an account."
      },

      {
        prompt: "Where did the Industrial Revolution first begin on a large scale?",
        options: [
          "Brazil",
          "Japan",
          "Egypt",
          "Britain"
        ],
        answer: 3,
        explanation: "Mechanized production grew in Britain during the late eighteenth century before expanding elsewhere."
      }
    ]
  }
};
