// Initializing questions...
const questions = [
    {
        prompt: "What is the capital of Nigeria?",
        answer: "Abuja"
    },
    {
        prompt: "3 + 2 = ?",
        answer: "5"
    },
    {
        prompt: "Which planet is known as the red planet?",
        answer: "Mars"
    },
    {
        prompt: "Who is the author of 'Things fall apart'?",
        answer: "Chinue Achebe"
    },
    {
        prompt: "In which year did Nigeria gain independence?",
        answer: "1960"
    }
];

// Initialize variable to keep wrong answers...
const wrong_responses = [];

// Initialize variable to keep scores
let score = 0;

// Looping through questions
for (let i = 0; i < questions.length; i++) {
    let question = questions[i];
    let response = prompt(question["prompt"]); // Storing user response to question

    // Comparing lower-cased values
    if (response.toLocaleLowerCase() === question["answer"].toLocaleLowerCase()) {
        score++;
    } else {
        // Storing wrong responses...
        wrong_responses.push({
            prompt: question["prompt"],
            answer: question["answer"],
            response: response
        });
    }
}

// Displaying quiz report...
for (let wrong_response of wrong_responses) {
    console.log(`Question: ${wrong_response["prompt"]}\nCorrect Answer ✅: ${wrong_response["answer"]}\nSupplied Answer ❌: ${wrong_response["response"]}`)
}

console.log(`Quiz Completed. Your score: ${score}/${questions.length}`);