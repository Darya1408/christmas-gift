


// SWITCH TO CALENDAR

const startButton = document.getElementById("startButton");
const hero = document.getElementById("hero");
const calendar = document.getElementById("calendar");

startButton.addEventListener("click", () => {
    hero.classList.add("hidden");
    calendar.classList.add("active");
});


// GIFTS

const gifts = document.querySelectorAll(".gift");
const giftModal = document.getElementById("giftModal");
const closeModal = document.getElementById("closeModal");

const modalNumber = document.getElementById("modalNumber");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const modalImage = document.getElementById("modalImage");

const giftInformation = [ 
    {
        title: "Our photo",
        text: "Наше ахуительное фото",
        image: "images/our-photo.webp"
    },
    {
        title: "Funny story",
        text: "Когда я пригласила тебя посмотреть на мою коллекцию духов и забыла пригласить тебя"
    },
    {
        title: "Our inside joke",
        text: "Zero knowledge"
    },
    {
        title: "Funny photo",
        text: "Этот ужас никогда не забуду",
        image: "images/funny-photo.webp"
    },
    {
        title: "A little letter",
        text: "Поздравляю zero knowledge с Новым годом. Желаю побольше удачи,денег на Сеул и поводов для радости. Пусть все проблемы решаются сами, а здравый смысл хотя бы иногда появлялся. Оставайся такой же какая есть, хотя некоторые моменты все таки можно было  бы исправить ;) "
    },
    {
        title: "Friendship test",
        text: "Let's see how well you know each other!"
    }
];

gifts.forEach((gift) => {
    gift.addEventListener("click", () => {
        gift.classList.add("opened");

        const number = Number(gift.dataset.gift);

        modalNumber.textContent = "GIFT 0" + (number + 1);
        modalTitle.textContent = giftInformation[number].title;
        if (number === 5) {
    modalText.style.display = "none";
    modalImage.style.display = "none";
    quiz.style.display = "block";

    currentQuestion = 0;
    correctAnswers = 0;

    quizCounter.style.display = "block";
    quizQuestion.style.display = "block";
    quizAnswers.style.display = "flex";
    quizNext.style.display = "inline-block";
    quizResult.style.display = "none";

    showQuestion();
} else {
    modalText.style.display = "block";
    modalText.textContent = giftInformation[number].text;
    quiz.style.display = "none";
}
        if (giftInformation[number].image) {
    modalImage.src = giftInformation[number].image;
    modalImage.style.display = "block";
} else {
    modalImage.style.display = "none";
    modalImage.src = "";
}

        giftModal.classList.add("active");
    });
});

closeModal.addEventListener("click", () => {
    giftModal.classList.remove("active");
});

giftModal.addEventListener("click", (event) => {
    if (event.target === giftModal) {
        giftModal.classList.remove("active");
    }
});
const friendshipQuestions = [
    {
        question: "Когда у меня день рождения?",
        answers: ["11 августа", "14 августа", "18 августа"],
        correct: 1
    },
    {
        question: "Мой любимый предмет в школе?",
        answers: ["Химия", "Английский", "Нихуя"],
        correct: 2
    },
    {
        question: "Какую книгу я тебе советовала?",
        answers: ["Ставок больше нет", "Мы не отбрасываем тени", "Алхимик"],
        correct: 0
    },
    {
        question: "Какой у меня пояс по тхэквондо?",
        answers: ["Белый", "Бело-жёлтый", "Жёлтый"],
        correct: 1
    },
    {
        question: "Какие мои любимые духи?",
        answers: ["Carolina Herrera", "Jean Paul Gaultier", "Tom Ford", "Все перечисленные"],
        correct: 3
    }
];

let currentQuestion = 0;
let correctAnswers = 0;
let selectedAnswer = null;

const quiz = document.getElementById("friendQuiz");
const quizQuestion = document.getElementById("quizQuestion");
const quizAnswers = document.getElementById("quizAnswers");
const quizNext = document.getElementById("quizNext");
const quizCounter = document.getElementById("quizCounter");
const quizProgressBar = document.getElementById("quizProgressBar");
const quizResult = document.getElementById("quizResult");
const quizRestart = document.getElementById("quizRestart");

function showQuestion() {
    const question = friendshipQuestions[currentQuestion];

    selectedAnswer = null;
    quizNext.disabled = true;

    quizCounter.textContent = `Вопрос ${currentQuestion + 1} из 5`;
    quizProgressBar.style.width = `${((currentQuestion + 1) / 5) * 100}%`;
    quizQuestion.textContent = question.question;
    quizAnswers.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "quiz-answer";
        button.textContent = answer;

       button.addEventListener("click", () => {
    if (selectedAnswer !== null) return;

    selectedAnswer = index;

    const correct = friendshipQuestions[currentQuestion].correct;

    document.querySelectorAll(".quiz-answer").forEach(item => {
        item.disabled = true;
    });

    if (index === correct) {
        button.classList.add("correct-answer");
    } else {
        button.classList.add("wrong-answer");

        document.querySelectorAll(".quiz-answer")[correct]
            .classList.add("correct-answer");
    }

    quizNext.disabled = false;
});

        quizAnswers.appendChild(button);
    });

    quizNext.textContent = currentQuestion === 4
        ? "Узнать результат"
        : "Следующий вопрос";
}

quizNext.addEventListener("click", () => {
    if (selectedAnswer === null) return;

    if (selectedAnswer === friendshipQuestions[currentQuestion].correct) {
        correctAnswers++;
    }

    currentQuestion++;

    if (currentQuestion < friendshipQuestions.length) {
        showQuestion();
    } else {
        showResult();
    }
});

function showResult() {
    quizCounter.style.display = "none";
    quizQuestion.style.display = "none";
    quizAnswers.style.display = "none";
    quizNext.style.display = "none";
    quizRestart.style.display = "inline-block";
    quizProgressBar.style.width = "100%";

    let message = "";

    if (correctAnswers === 5) {
        message = "Ты знаешь меня идеально! ❤️";
    } else if (correctAnswers >= 3) {
        message = "Очень неплохо! Ты многое обо мне знаешь!";
    } else {
        message = "Нам определённо нужно больше времени вместе!";
    }

    quizResult.style.display = "block";
    quizResult.innerHTML = `
        <h3>Твой результат</h3>
        <p>${correctAnswers} из 5 правильных ответов</p>
        <p>${message}</p>
        <p>Спасибо, что прошла мой маленький тест ❤️</p>
    `;
}
quizRestart.addEventListener("click", () => {
    currentQuestion = 0;
    correctAnswers = 0;

    quizResult.style.display = "none";
    quizRestart.style.display = "none";

    quizCounter.style.display = "block";
    quizQuestion.style.display = "block";
    quizAnswers.style.display = "flex";
    quizNext.style.display = "inline-block";

    showQuestion();
});
const snowContainer = document.getElementById("snow-container");

function createSnowflake() {
    const snowflake = document.createElement("div");

    snowflake.className = "snowflake";
    snowflake.textContent = Math.random() > 0.8 ? "✧" : "❄";

    snowflake.style.left = Math.random() * 100 + "vw";
    snowflake.style.fontSize = (Math.random() * 12 + 8) + "px";
    snowflake.style.animationDuration = (Math.random() * 5 + 6) + "s";
    snowflake.style.opacity = Math.random() * 0.6 + 0.3;

    snowContainer.appendChild(snowflake);

    setTimeout(() => {
        snowflake.remove();
    }, 12000);
}

setInterval(createSnowflake, 250);