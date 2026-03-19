/**
 * Quiz Engine - Core quiz logic
 * Handles quiz session management and answer evaluation.
 */

/**
 * Shuffles an array in place using Fisher-Yates algorithm.
 * @param {Array} arr
 * @returns {Array}
 */
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

/**
 * Starts a quiz session by shuffling and returning a limited set of questions.
 * @param {Array} mcqs - Array of MCQ objects from the database
 * @param {number} limit - Max number of questions to include
 * @returns {Array} - Shuffled MCQs
 */
function startQuiz(mcqs, limit = 10) {
    const shuffled = shuffle([...mcqs]);
    return shuffled.slice(0, limit);
}

/**
 * Evaluates a user's answers against the correct answers.
 * @param {Array} mcqs - Array of MCQ objects
 * @param {Object} userAnswers - Map of mcq._id (string) => user's chosen answer
 * @returns {Object} - { score, total, results }
 */
function evaluateQuiz(mcqs, userAnswers) {
    let score = 0;
    const results = mcqs.map((mcq) => {
        const userAnswer = userAnswers[mcq._id.toString()];
        const isCorrect = userAnswer === mcq.correctAnswer;
        if (isCorrect) score++;
        return {
            question: mcq.question,
            userAnswer,
            correctAnswer: mcq.correctAnswer,
            isCorrect,
        };
    });
    return { score, total: mcqs.length, results };
}

module.exports = { startQuiz, evaluateQuiz };
