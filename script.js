class CountryQuiz {
    constructor() {
        this.countries = [];
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        this.totalQuestions = 10;
        
        this.init();
    }

    async init() {
        try {
            await this.loadCountries();
            this.generateQuestions();
            this.setupEventListeners();
            this.showQuizScreen();
        } catch (error) {
            console.error('Error initializing quiz:', error);
            this.showError('Failed to load countries. Please try again.');
        }
    }

    async loadCountries() {
        try {
            const response = await fetch('https://restcountries.com/v3.1/all?fields=name,capital,population,region,flags,currencies');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.countries = await response.json();
            
            // Filter out countries without essential data
            this.countries = this.countries.filter(country => 
                country.name?.common && 
                country.flags?.png && 
                country.capital?.[0]
            );
        } catch (error) {
            console.error('Error loading countries:', error);
            throw error;
        }
    }

    generateQuestions() {
        this.questions = [];
        const questionTypes = [
            'flag',
            'capital', 
            'population',
            'region'
        ];

        // Shuffle countries
        const shuffledCountries = [...this.countries].sort(() => Math.random() - 0.5);

        for (let i = 0; i < this.totalQuestions; i++) {
            const questionType = questionTypes[Math.floor(Math.random() * questionTypes.length)];
            const correctCountry = shuffledCountries[i % shuffledCountries.length];
            
            let question;
            switch (questionType) {
                case 'flag':
                    question = this.generateFlagQuestion(correctCountry);
                    break;
                case 'capital':
                    question = this.generateCapitalQuestion(correctCountry);
                    break;
                case 'population':
                    question = this.generatePopulationQuestion(correctCountry);
                    break;
                case 'region':
                    question = this.generateRegionQuestion(correctCountry);
                    break;
            }
            
            if (question) {
                this.questions.push(question);
            }
        }
    }

    generateFlagQuestion(correctCountry) {
        const options = this.getRandomCountries(correctCountry, 3);
        options.push(correctCountry);
        this.shuffleArray(options);

        return {
            type: 'flag',
            question: `Which country does this flag belong to?`,
            flag: correctCountry.flags.png,
            options: options.map(country => country.name.common),
            correctAnswer: correctCountry.name.common,
            correctIndex: options.findIndex(country => country.name.common === correctCountry.name.common)
        };
    }

    generateCapitalQuestion(correctCountry) {
        if (!correctCountry.capital?.[0]) return null;
        
        const options = this.getRandomCountries(correctCountry, 3);
        options.push(correctCountry);
        this.shuffleArray(options);

        return {
            type: 'capital',
            question: `What is the capital of ${correctCountry.name.common}?`,
            options: options.map(country => country.capital?.[0] || 'Unknown').filter(cap => cap !== 'Unknown'),
            correctAnswer: correctCountry.capital[0],
            correctIndex: options.findIndex(country => country.capital?.[0] === correctCountry.capital[0])
        };
    }

    generatePopulationQuestion(correctCountry) {
        if (!correctCountry.population) return null;
        
        const options = this.getRandomCountries(correctCountry, 3);
        options.push(correctCountry);
        this.shuffleArray(options);

        return {
            type: 'population',
            question: `Which country has a population of approximately ${this.formatPopulation(correctCountry.population)}?`,
            options: options.map(country => country.name.common),
            correctAnswer: correctCountry.name.common,
            correctIndex: options.findIndex(country => country.name.common === correctCountry.name.common)
        };
    }

    generateRegionQuestion(correctCountry) {
        if (!correctCountry.region) return null;
        
        const options = this.getRandomCountries(correctCountry, 3);
        options.push(correctCountry);
        this.shuffleArray(options);

        return {
            type: 'region',
            question: `Which country is located in ${correctCountry.region}?`,
            options: options.map(country => country.name.common),
            correctAnswer: correctCountry.name.common,
            correctIndex: options.findIndex(country => country.name.common === correctCountry.name.common)
        };
    }

    getRandomCountries(excludeCountry, count) {
        const filtered = this.countries.filter(country => 
            country.name.common !== excludeCountry.name.common
        );
        const shuffled = filtered.sort(() => Math.random() - 0.5);
        return shuffled.slice(0, count);
    }

    shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
    }

    formatPopulation(population) {
        if (population >= 1000000) {
            return `${(population / 1000000).toFixed(1)} million`;
        } else if (population >= 1000) {
            return `${(population / 1000).toFixed(0)}K`;
        }
        return population.toString();
    }

    setupEventListeners() {
        document.getElementById('prev-btn').addEventListener('click', () => this.previousQuestion());
        document.getElementById('next-btn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('play-again-btn').addEventListener('click', () => this.resetQuiz());
    }

    showQuizScreen() {
        document.getElementById('loading-screen').classList.remove('active');
        document.getElementById('quiz-screen').classList.add('active');
        this.displayQuestion();
    }

    displayQuestion() {
        const question = this.questions[this.currentQuestionIndex];
        if (!question) return;

        // Update question text
        const questionElement = document.getElementById('question-text');
        if (question.type === 'flag') {
            questionElement.innerHTML = `
                ${question.question}
                <div class="flag-container">
                    <img src="${question.flag}" alt="Flag" class="flag" style="max-width: 200px; max-height: 120px; border-radius: 8px; margin: 20px auto; display: block;">
                </div>
            `;
        } else {
            questionElement.textContent = question.question;
        }

        // Update options
        const optionsContainer = document.getElementById('options-container');
        optionsContainer.innerHTML = '';

        question.options.forEach((option, index) => {
            const optionElement = document.createElement('div');
            optionElement.className = 'option';
            optionElement.innerHTML = `
                <span>${option}</span>
                <img class="option-icon" src="resources/Check_round_fill.svg" alt="Correct">
            `;
            
            optionElement.addEventListener('click', () => this.selectAnswer(index));
            optionsContainer.appendChild(optionElement);
        });

        // Update navigation
        this.updateNavigation();
        this.updateScore();

        // Show previous answer if exists
        if (this.userAnswers[this.currentQuestionIndex] !== undefined) {
            this.showAnswerResult(this.userAnswers[this.currentQuestionIndex]);
        }
    }

    selectAnswer(selectedIndex) {
        const question = this.questions[this.currentQuestionIndex];
        this.userAnswers[this.currentQuestionIndex] = selectedIndex;

        // Update score if first time answering this question
        if (selectedIndex === question.correctIndex) {
            this.score++;
        }

        this.showAnswerResult(selectedIndex);
    }

    showAnswerResult(selectedIndex) {
        const question = this.questions[this.currentQuestionIndex];
        const options = document.querySelectorAll('.option');

        options.forEach((option, index) => {
            option.classList.add('disabled');
            
            if (index === question.correctIndex) {
                option.classList.add('correct');
                option.querySelector('.option-icon').src = 'resources/Check_round_fill.svg';
            } else if (index === selectedIndex && index !== question.correctIndex) {
                option.classList.add('incorrect');
                option.querySelector('.option-icon').src = 'resources/Close_round_fill.svg';
            }
        });

        // Enable next button
        document.getElementById('next-btn').disabled = false;

        // Auto-advance after delay if not last question
        if (this.currentQuestionIndex < this.questions.length - 1) {
            setTimeout(() => {
                this.nextQuestion();
            }, 2000);
        } else {
            // Show finish button or auto-finish
            setTimeout(() => {
                this.showResults();
            }, 2000);
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.questions.length - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
        } else {
            this.showResults();
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
        }
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const currentQuestionSpan = document.getElementById('current-question');

        prevBtn.disabled = this.currentQuestionIndex === 0;
        nextBtn.disabled = this.userAnswers[this.currentQuestionIndex] === undefined;
        currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
    }

    updateScore() {
        document.getElementById('current-score').textContent = this.score;
    }

    showResults() {
        document.getElementById('quiz-screen').classList.remove('active');
        document.getElementById('results-screen').classList.add('active');
        document.getElementById('final-score').textContent = this.score;
    }

    resetQuiz() {
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.userAnswers = [];
        
        document.getElementById('results-screen').classList.remove('active');
        document.getElementById('loading-screen').classList.add('active');
        
        // Regenerate questions with different countries
        setTimeout(() => {
            this.generateQuestions();
            this.showQuizScreen();
        }, 1000);
    }

    showError(message) {
        const loadingScreen = document.getElementById('loading-screen');
        loadingScreen.innerHTML = `
            <div class="loading-container">
                <p style="color: #ff6b6b; font-size: 1.2rem; font-weight: bold;">${message}</p>
                <button onclick="location.reload()" style="margin-top: 20px; padding: 10px 20px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">
                    Try Again
                </button>
            </div>
        `;
    }
}

// Initialize the quiz when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new CountryQuiz();
});