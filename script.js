// Data
const quizQuestions = {
    level1: [
        { question: "What does 'AI' stand for?", options: ["Artificial Intelligence", "Algorithmic Innovation", "Automated Interface", "Advanced Integration"], answer: 0 },
        { question: "Which of the following is a type of AI?", options: ["Deep Learning", "Shallow Learning", "Broad Learning", "Surface Learning"], answer: 0 },
        { question: "What is a neural network inspired by?", options: ["A computer chip", "The human brain", "A plant's root system", "A spider's web"], answer: 1 },
        { question: "What is a 'chatbot'?", options: ["A robot that cleans floors", "A program that simulates human conversation", "A type of computer virus", "A tool for editing videos"], answer: 1 },
        { question: "What is the goal of AI?", options: ["To replace all human jobs", "To make machines think and act like humans", "To create robots for war", "To control the world"], answer: 1 },
        { question: "Which famous chess-playing AI beat Garry Kasparov?", options: ["AlphaGo", "Watson", "Deep Blue", "Siri"], answer: 2 },
        { question: "What is 'Machine Learning'?", options: ["A type of programming language", "A subset of AI that allows systems to learn from data", "A method for building robots", "A way to organize files"], answer: 1 },
        { question: "What is 'NLP' in AI?", options: ["Neural Logic Programming", "Network Learning Protocol", "New Language Pathways", "Natural Language Processing"], answer: 3 },
        { question: "Who is considered a pioneer of AI?", options: ["Albert Einstein", "Thomas Edison", "Nikola Tesla", "Alan Turing"], answer: 3 },
        { question: "What is 'Computer Vision'?", options: ["A new type of monitor", "A program for graphic design", "An AI field that helps computers 'see' and interpret images", "A system for tracking viruses"], answer: 2 }
    ],
    level2: [
        { question: "What is the 'Turing Test'?", options: ["A speed test for computers", "A test to determine if a machine can exhibit human-like intelligence", "A security protocol for AI systems", "A test for computer viruses"], answer: 1 },
        { question: "What is a 'training dataset' in machine learning?", options: ["A gym workout plan for programmers", "A collection of quiz questions", "A large set of data used to train an AI model", "A list of computer commands"], answer: 2 },
        { question: "What is 'Reinforcement Learning'?", options: ["A type of weightlifting exercise", "An AI method where a system learns by trial and error", "A method for strengthening computer hardware", "A way to back up data"], answer: 1 },
        { question: "What is a 'neuron' in a neural network?", options: ["A data storage unit", "A software bug", "A fundamental unit that processes information", "A type of electrical wire"], answer: 2 },
        { question: "What is 'Deep Learning' a subfield of?", options: ["Cybersecurity", "Machine Learning", "Robotics", "Data Science"], answer: 1 },
        { question: "What is an 'algorithm'?", options: ["A type of computer hardware", "A video game character", "A set of rules or steps to solve a problem", "A way to save a file"], answer: 2 },
        { question: "What is 'supervised learning'?", options: ["Learning without any guidance", "Learning with a labeled dataset where the correct answers are known", "A type of learning done in a classroom", "Learning under a supervisor"], answer: 1 },
        { question: "What is 'unsupervised learning'?", options: ["Learning with supervision", "Learning with an unlabeled dataset to find patterns", "A type of learning done alone", "Learning without a computer"], answer: 1 },
        { question: "Which company developed the AI model 'BERT'?", options: ["Microsoft", "Google", "Amazon", "Apple"], answer: 1 },
        { question: "What does the 'Big Data' term refer to?", options: ["A big database", "A type of large computer", "A viral internet trend", "Extremely large and complex datasets"], answer: 3 }
    ],
    level3: [
        { question: "What is 'Generative AI'?", options: ["AI that analyzes existing data", "AI that creates new, original content like text or images", "AI that controls robots", "AI that plays games"], answer: 1 },
        { question: "What is a 'convolutional neural network' (CNN) primarily used for?", options: ["Text generation", "Voice recognition", "Image and video analysis", "Financial prediction"], answer: 2 },
        { question: "What is 'prompt engineering'?", options: ["A type of software development", "Designing effective prompts for AI models like ChatGPT", "Building AI hardware", "Training AI models from scratch"], answer: 1 },
        { question: "What is an 'ethical dilemma' in AI?", options: ["Choosing which programming language to use", "Deciding how to ensure AI systems are fair and safe for everyone", "Figuring out the best way to store data", "Selecting the right computer to run AI on"], answer: 1 },
        { question: "What is 'Transfer Learning'?", options: ["Moving data between two computers", "Using a pre-trained model for a new, related task", "Learning a new programming language", "Training an AI model from zero knowledge"], answer: 1 },
        { question: "What is the 'Singularity' in AI?", options: ["A type of AI algorithm", "A programming error", "A specific type of neural network", "A hypothetical future point where AI surpasses human intelligence"], answer: 3 },
        { question: "What is a 'recurrent neural network' (RNN) best suited for?", options: ["Image recognition", "Playing chess", "Solving math problems", "Processing sequential data like text or speech"], answer: 3 },
        { question: "What is 'bias' in AI?", options: ["A type of algorithm", "A programming style", "When an AI system makes unfair decisions due to skewed training data", "A physical component of a computer"], answer: 2 },
        { question: "What does 'GAN' stand for in AI?", options: ["General AI Network", "Global Action Node", "Generative Adversarial Network", "Gradient Analysis Network"], answer: 2 },
        { question: "What is the 'ELIZA' effect?", options: ["A type of computer virus", "The tendency to over-attribute human intelligence to a computer program", "A coding error that causes a crash", "The feeling of excitement when a program works"], answer: 1 }
    ]
};

const facts = [
    "Artificial intelligence has been a field of study since the 1950s.",
    "The first AI program was created in 1951 to play checkers.",
    "AI is used in your daily life in things like GPS navigation, streaming services recommendations, and voice assistants."
];

const levels = ["level1", "level2", "level3"];
const timers = {
    level1: 15,
    level2: 20,
    level3: 25
};
const scores = {
    level1: 0,
    level2: 0,
    level3: 0
};

let currentLevelIndex = 0;
let currentQuestionIndex = 0;
let totalScore = 0;
let timerId = null;
let username = '';
let leaderboard = JSON.parse(localStorage.getItem('leaderboard')) || [];
let isMuted = false;

// DOM Elements
const homePage = document.getElementById('home-page');
const quizPage = document.getElementById('quiz-page');
const levelCompletePage = document.getElementById('level-complete-page');
const resultPage = document.getElementById('result-page');

const startBtn = document.getElementById('start-btn');
const usernameInput = document.getElementById('username-input');
const musicToggleBtn = document.getElementById('music-toggle-btn');
const muteToggleBtn = document.getElementById('mute-toggle-btn');

const welcomeMessage = document.getElementById('welcome-message');
const levelDisplay = document.getElementById('level-display');
const progressBarFill = document.getElementById('progress-bar-fill');
const questionCountDisplay = document.getElementById('question-count');
const timerDisplay = document.getElementById('timer');
const questionText = document.getElementById('question');
const optionButtons = document.querySelectorAll('.option-btn');
const feedbackText = document.getElementById('feedback-text');
const correctAnswerText = document.getElementById('correct-answer-text');
const nextBtn = document.getElementById('next-btn');

const endLevelMessage = document.getElementById('end-level-message');
const levelScoreDisplay = document.getElementById('level-score-display');
const engineeringFact = document.getElementById('engineering-fact');
const nextLevelBtn = document.getElementById('next-level-btn');

const resultUsernameDisplay = document.getElementById('result-username-display');
const totalScoreDisplay = document.getElementById('total-score-display');
const resultMessage = document.getElementById('result-message');
const badgeImage = document.getElementById('badge-image');
const leaderboardList = document.getElementById('leaderboard-list');
const restartBtn = document.getElementById('restart-btn');
const shareBtn = document.getElementById('share-btn');

// Audio Elements
const backgroundMusic = document.getElementById('background-music');
const clickSound = document.getElementById('click-sound');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');
const rushSound = document.getElementById('rush-sound');
const beepSound = document.getElementById('beep-sound');
const clapSound = document.getElementById('clap-sound');
const resultSound = document.getElementById('result-sound');
const fireworksSound = document.getElementById('fireworks-sound');

// Functions
function showPage(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active-page'));
    page.classList.add('active-page');
}

function playSound(sound) {
    if (!isMuted) {
        sound.currentTime = 0;
        sound.play().catch(e => console.error("Sound play error:", e));
    }
}

function startQuiz() {
    username = usernameInput.value.trim();
    if (username === "") {
        alert("Please enter your name to start the quiz.");
        return;
    }
    
    // Play background music after user interaction (for mobile compatibility)
    backgroundMusic.play();

    playSound(clickSound);
    currentLevelIndex = 0;
    totalScore = 0;
    for (const level in scores) {
        scores[level] = 0;
    }
    showPage(quizPage);
    startLevel();
}

function startLevel() {
    currentQuestionIndex = 0;
    const currentLevel = levels[currentLevelIndex];
    levelDisplay.textContent = `Level ${currentLevelIndex + 1}`;
    welcomeMessage.textContent = `Good luck, ${username}!`;
    loadQuestion();
    
    // Reset progress bar
    progressBarFill.style.width = '0%';
}

function loadQuestion() {
    const currentLevel = levels[currentLevelIndex];
    const questionData = quizQuestions[currentLevel][currentQuestionIndex];

    if (!questionData) {
        endLevel();
        return;
    }

    resetState();
    questionText.textContent = questionData.question;
    questionCountDisplay.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions[currentLevel].length}`;
    
    // Update progress bar
    const progress = ((currentQuestionIndex) / quizQuestions[currentLevel].length) * 100;
    progressBarFill.style.width = `${progress}%`;

    optionButtons.forEach((btn, index) => {
        btn.textContent = questionData.options[index];
        btn.onclick = () => checkAnswer(btn, index);
        btn.style.pointerEvents = 'auto'; // Re-enable clicks
    });

    startTimer(timers[currentLevel]);
}

function startTimer(duration) {
    let timeLeft = duration;
    timerDisplay.textContent = timeLeft;
    
    timerId = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = timeLeft;
        
        if (timeLeft <= 5 && timeLeft > 0) {
            playSound(rushSound);
        } else if (timeLeft <= 0) {
            clearInterval(timerId);
            rushSound.pause();
            playSound(beepSound);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    const currentLevel = levels[currentLevelIndex];
    const questionData = quizQuestions[currentLevel][currentQuestionIndex];
    const correctOption = questionData.answer;
    
    feedbackText.textContent = `⏳ Time's up! Don't give up, ${username}!`;
    correctAnswerText.textContent = `The correct answer is: ${questionData.options[correctOption]}`;
    
    optionButtons[correctOption].classList.add('correct');
    playSound(correctSound);

    disableOptions();
    nextBtn.style.display = 'block';
}

function checkAnswer(selectedBtn, selectedIndex) {
    clearInterval(timerId);
    rushSound.pause();
    disableOptions();

    const currentLevel = levels[currentLevelIndex];
    const questionData = quizQuestions[currentLevel][currentQuestionIndex];
    const isCorrect = (selectedIndex === questionData.answer);
    
    if (isCorrect) {
        playSound(correctSound);
        scores[currentLevel]++;
        feedbackText.textContent = `Awesome, ${username}! 🎉`;
        selectedBtn.classList.add('correct');
        
        setTimeout(() => {
            goToNextQuestion(); // Automatically go to next question
        }, 1000); // 1 second delay
    } else {
        playSound(wrongSound);
        feedbackText.textContent = `Nice try, ${username}! 😥`;
        selectedBtn.classList.add('wrong');
        correctAnswerText.textContent = `The correct answer is: ${questionData.options[questionData.answer]}`;
        optionButtons[questionData.answer].classList.add('correct');
        
        nextBtn.style.display = 'block'; // Show 'Next' button only on wrong answer
    }
}

function resetState() {
    nextBtn.style.display = 'none';
    feedbackText.textContent = '';
    correctAnswerText.textContent = '';
    
    optionButtons.forEach(btn => {
        btn.classList.remove('correct', 'wrong');
        btn.style.pointerEvents = 'auto';
    });
}

function disableOptions() {
    optionButtons.forEach(btn => btn.style.pointerEvents = 'none');
}

function goToNextQuestion() {
    playSound(clickSound);
    currentQuestionIndex++;
    loadQuestion();
}

function endLevel() {
    clearInterval(timerId);
    rushSound.pause();
    playSound(clapSound);
    
    const currentLevel = levels[currentLevelIndex];
    const levelScore = scores[currentLevel];
    totalScore += levelScore;
    
    levelScoreDisplay.textContent = `Your score for Level ${currentLevelIndex + 1}: ${levelScore} / ${quizQuestions[currentLevel].length}`;
    engineeringFact.textContent = facts[currentLevelIndex];
    
    showPage(levelCompletePage);
    
    if (currentLevelIndex >= levels.length - 1) {
        nextLevelBtn.textContent = 'See Results';
    } else {
        nextLevelBtn.textContent = 'Go to Next Level';
    }
}

function goToNextLevel() {
    playSound(clickSound);
    currentLevelIndex++;
    if (currentLevelIndex < levels.length) {
        showPage(quizPage);
        startLevel();
    } else {
        showResults();
    }
}

function getBadge() {
    const totalQuestions = quizQuestions.level1.length + quizQuestions.level2.length + quizQuestions.level3.length;
    const scorePercentage = (totalScore / totalQuestions) * 100;
    
    if (scorePercentage >= 80) return 'AI_Master.png';
    if (scorePercentage >= 50) return 'AI_Explorer.png';
    return 'AI_Beginner.png';
}

function getResultText() {
    const totalQuestions = quizQuestions.level1.length + quizQuestions.level2.length + quizQuestions.level3.length;
    const scorePercentage = (totalScore / totalQuestions) * 100;

    if (scorePercentage >= 90) return `Excellent work, ${username}! You're an AI star 🌟.`;
    if (scorePercentage >= 70) return `Great job, ${username}! You're a true AI explorer.`;
    if (scorePercentage >= 50) return `Well done, ${username}! A solid start to your AI journey.`;
    return `Good effort, ${username}! Every expert was once a beginner.`;
}

function updateLeaderboard() {
    leaderboard.push({ name: username, score: totalScore });
    leaderboard.sort((a, b) => b.score - a.score);
    leaderboard = leaderboard.slice(0, 5);
    localStorage.setItem('leaderboard', JSON.stringify(leaderboard));
}

function displayLeaderboard() {
    leaderboardList.innerHTML = '';
    leaderboard.forEach((player, index) => {
        const li = document.createElement('li');
        li.textContent = `${index + 1}. ${player.name} - ${player.score} points`;
        leaderboardList.appendChild(li);
    });
}

function showResults() {
    playSound(resultSound);
    playSound(fireworksSound);
    showPage(resultPage);

    updateLeaderboard();
    displayLeaderboard();
    
    const badge = getBadge();
    const resultMessageText = getResultText();
    
    resultUsernameDisplay.textContent = `${username}'s Result`;
    totalScoreDisplay.textContent = `Total Score: ${totalScore}`;
    resultMessage.textContent = resultMessageText;
    badgeImage.src = `images/badges/${badge}`;
}

function restartQuiz() {
    playSound(clickSound);
    fireworksSound.pause();
    showPage(homePage);
}

function shareResult() {
    playSound(clickSound);
    const resultText = `I scored ${totalScore} on the AI Quiz Challenge! Can you beat my score? #AIQuizChallenge`;
    navigator.clipboard.writeText(resultText).then(() => {
        alert("Results copied to clipboard! You can now paste and share.");
    }).catch(err => {
        console.error("Could not copy text: ", err);
    });
}

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', goToNextQuestion);
nextLevelBtn.addEventListener('click', goToNextLevel);
restartBtn.addEventListener('click', restartQuiz);
shareBtn.addEventListener('click', shareResult);

musicToggleBtn.addEventListener('click', () => {
    if (backgroundMusic.paused) {
        backgroundMusic.play();
        musicToggleBtn.textContent = 'Pause Background Music';
    } else {
        backgroundMusic.pause();
        musicToggleBtn.textContent = 'Play Background Music';
    }
    playSound(clickSound);
});

muteToggleBtn.addEventListener('click', () => {
    isMuted = !isMuted;
    
    if (isMuted) {
        backgroundMusic.pause();
        rushSound.pause();
        muteToggleBtn.textContent = 'Unmute All Sounds';
    } else {
        muteToggleBtn.textContent = 'Mute All Sounds';
    }
    playSound(clickSound);
});

// Initial State
window.onload = () => {
    showPage(homePage);
    displayLeaderboard();
};