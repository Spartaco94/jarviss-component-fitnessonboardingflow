```javascript
class FitnessOnboardingFlow {
    constructor(containerId) {
        this.container = document.getElementById(containerId);
        this.quizContainer = document.getElementById('fitness-quiz');
        this.resultsContainer = document.getElementById('fitness-results');
        this.questions = this.generateQuestions();
        this.userAnswers = [];
        this.initQuiz();
    }

    generateQuestions() {
        return [
            {
                text: "Qual è il tuo obiettivo principale?",
                options: [
                    "Perdere peso",
                    "Aumentare massa muscolare", 
                    "Migliorare resistenza",
                    "Tonificare il corpo"
                ]
            },
            {
                text: "Quante volte a settimana fai attività fisica?",
                options: [
                    "Mai o quasi mai",
                    "1-2 volte",
                    "3-4 volte", 
                    "5 o più volte"
                ]
            }
            // Altre domande...
        ];
    }

    initQuiz() {
        this.questions.forEach((question, index) => {
            const questionElement = this.createQuestionElement(question, index);
            this.quizContainer.appendChild(questionElement);
        });
    }

    createQuestionElement(question, index) {
        const questionDiv = document.createElement('div');
        questionDiv.classList.add('quiz-question');
        
        const questionText = document.createElement('h3');
        questionText.textContent = question.text;
        questionDiv.appendChild(questionText);

        const optionsContainer = document.createElement('div');
        optionsContainer.classList.add('quiz-options');

        question.options.forEach((option, optionIndex) => {
            const optionElement = document.createElement('div');
            optionElement.classList.add('quiz-option');
            optionElement.textContent = option;
            optionElement.onclick = () => this.selectAnswer(index, optionIndex);
            optionsContainer.appendChild(optionElement);
        });

        questionDiv.appendChild(optionsContainer);
        return questionDiv;
    }

    selectAnswer(questionIndex, optionIndex) {
        this.userAnswers[questionIndex] = optionIndex;
        
        if(this.userAnswers.length === this.questions.length) {
            this.showResults();
        }
    }

    showResults() {
        this.quizContainer.style.display = 'none';
        this.resultsContainer.style.display = 'block';
        
        const recommendation = this.generateRecommendation();
        this.resultsContainer.innerHTML = `
            <h2>Il Tuo Percorso Fitness</h2>
            <p>${recommendation}</p>
        `;
    }

    generateRecommendation() {
        // Logica di raccomandazione basata sulle risposte
        const weightLossAnswers = [0, 1, 2];
        const muscleGainAnswers = [1, 2, 3];

        if(weightLossAnswers.includes(this.userAnswers[0])) {
            return "Consigliamo un programma di allenamento cardio e dimagrimento.";
        }

        if(muscleGainAnswers.includes(this.userAnswers[0])) {
            return "Consigliamo un programma di potenziamento muscolare e sollevamento pesi.";
        }

        return "Programma fitness personalizzato in base ai tuoi obiettivi.";
    }
}

// Inizializzazione
document.addEventListener('DOMContentLoaded', () => {
    new FitnessOnboardingFlow('fitness-onboarding-container');
});
```