(function () {
  const pools = globalThis.AMVI_TOPIC_QUESTION_POOLS || {};
  const normalize = value => value.trim().toLowerCase();

  for (const [poolKey, questions] of Object.entries(pools)) {
    if (!poolKey.startsWith("p1-")) {
      continue;
    }

    const coverageByAnswer = new Map();
    const uniqueAnswers = new Map();
    for (const question of questions) {
      const answer = question.options[question.correctAnswer];
      const normalizedAnswer = normalize(answer);
      if (!coverageByAnswer.has(normalizedAnswer)) {
        coverageByAnswer.set(normalizedAnswer, new Set());
        uniqueAnswers.set(normalizedAnswer, answer);
      }
      coverageByAnswer.get(normalizedAnswer).add(question.coverage);
    }

    const answerChoices = [...uniqueAnswers.values()];
    for (const question of questions) {
      const correctAnswer = question.options[question.correctAnswer];
      const correctCoverage = coverageByAnswer.get(normalize(correctAnswer));
      if (!correctCoverage || !correctCoverage.has(question.coverage)) {
        throw new Error(`Correct answer is not mapped to its coverage area in ${poolKey}.`);
      }

      const distractors = [];
      const candidates = [
        ...question.options.filter((_, index) => index !== question.correctAnswer),
        ...answerChoices
      ];
      for (const candidate of candidates) {
        const normalizedCandidate = normalize(candidate);
        const candidateCoverage = coverageByAnswer.get(normalizedCandidate);
        if (
          normalizedCandidate !== normalize(correctAnswer) &&
          candidateCoverage &&
          !candidateCoverage.has(question.coverage) &&
          !distractors.some(option => normalize(option) === normalizedCandidate)
        ) {
          distractors.push(candidate);
        }
        if (distractors.length === 3) {
          break;
        }
      }

      if (distractors.length !== 3) {
        throw new Error(`Could not create three distinct distractors for ${poolKey}.`);
      }

      const correctIndex = question.correctAnswer;
      distractors.splice(correctIndex, 0, correctAnswer);
      question.options = distractors;
      const coverageLabel = question.coverage.replace(/-/g, " ");
      question.explanationEn = `${correctAnswer} is the correct selection for ${coverageLabel}; the other choices belong to different syllabus areas.`;
      question.explanationTe = `సరైన సమాధానం: ${correctAnswer}. ఈ అంశానికి సంబంధించిన సరైన ఎంపిక ఇది.`;
    }
  }
})();
