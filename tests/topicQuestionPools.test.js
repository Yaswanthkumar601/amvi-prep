const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { QUESTION_BANK } = require("../js/questionBank");

const root = path.join(__dirname, "..");
const context = vm.createContext({ console });
context.globalThis = context;

vm.runInContext(fs.readFileSync(path.join(root, "js", "syllabusData.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "officialSyllabus.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "questionBank.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolsPaper1.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolsPaper2.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolQuality.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "questionTranslationsTe.js"), "utf8"), context);

const syllabus = vm.runInContext("APPSC_AMVI_DATA.syllabus", context);
const pools = context.AMVI_TOPIC_QUESTION_POOLS;
const questionTranslations = context.AMVI_QUESTION_TRANSLATIONS_TE;
const coreQuestions = vm.runInContext("QUESTION_BANK", context);
assert.equal(Object.keys(questionTranslations).length, 3800, "every core and topic question should have Telugu translations");
for (const question of coreQuestions) {
  const translation = questionTranslations[question.id];
  assert.ok(translation && /[\u0c00-\u0c7f]/.test(translation.question), `${question.id} needs a Telugu question`);
  assert.equal(translation.options.length, question.options.length, `${question.id} needs translated answer choices`);
  assert.ok(translation.options.every(option => typeof option === "string" && option.trim()), `${question.id} needs non-empty Telugu answer choices`);
}
const topics = [
  ...syllabus.paper1.units.flatMap(unit => unit.topics.map((topic, index) => ({
    paper: 1,
    key: `${unit.id}-t${index}`
  }))),
  ...syllabus.paper2.units.flatMap(unit => unit.topics.map((topic, index) => ({
    paper: 2,
    key: `${unit.id}-t${index}`
  })))
];

assert.equal(topics.length, 33, "the notification syllabus should have 33 practice topics");

for (const { key } of topics) {
  const questions = pools[key];
  assert.ok(Array.isArray(questions), `${key} should have a question pool`);
  assert.equal(questions.length, 100, `${key} should contain 100 questions`);
  const poolParts = /^(p[12]-u\d+)-t(\d+)$/.exec(key);
  assert.ok(poolParts, `${key} should map to a syllabus topic`);
  const questionIdPrefix = `topic_${poolParts[1].replace(/-/g, "_")}_${poolParts[2]}_q`;
  for (const [index, question] of questions.entries()) {
    const translation = questionTranslations[`${questionIdPrefix}${String(index + 1).padStart(3, "0")}`];
    assert.ok(translation && /[\u0c00-\u0c7f]/.test(translation.question), `${key} question ${index + 1} needs a Telugu question`);
    assert.equal(translation.options.length, question.options.length, `${key} question ${index + 1} needs translated answer choices`);
    assert.ok(translation.options.every(option => typeof option === "string" && option.trim()), `${key} question ${index + 1} needs non-empty Telugu answer choices`);
  }

  const coverageCounts = new Map();
  const coverageAnswers = new Map();
  const stems = new Set();
  const correctIndexCounts = [0, 0, 0, 0];
  const answerCoverages = new Map();
  if (key.startsWith("p1-")) {
    for (const question of questions) {
      const answer = question.options[question.correctAnswer].trim().toLowerCase();
      if (!answerCoverages.has(answer)) {
        answerCoverages.set(answer, new Set());
      }
      answerCoverages.get(answer).add(question.coverage);
    }
  }
  for (const [index, question] of questions.entries()) {
    assert.equal(typeof question.question, "string", `${key} question ${index + 1} needs a stem`);
    const normalizedStem = question.question.trim().toLowerCase();
    assert.ok(normalizedStem, `${key} question ${index + 1} has an empty stem`);
    assert.ok(!stems.has(normalizedStem), `${key} repeats a question stem`);
    stems.add(normalizedStem);
    assert.equal(question.options.length, 4, `${key} question ${index + 1} needs four choices`);
    assert.equal(new Set(question.options).size, 4, `${key} question ${index + 1} repeats a choice`);
    assert.ok(Number.isInteger(question.correctAnswer) && question.correctAnswer >= 0 && question.correctAnswer < 4);
    correctIndexCounts[question.correctAnswer]++;
    assert.ok(question.explanationEn && question.explanationTe, `${key} needs bilingual explanations`);
    assert.doesNotMatch(
      question.explanationEn,
      /\d\.\d{8,}/,
      `${key} question ${index + 1} should not expose floating-point precision noise`
    );
    assert.match(question.explanationTe, /[\u0c00-\u0c7f]/, `${key} needs a Telugu explanation`);
    assert.ok(question.coverage, `${key} question ${index + 1} needs a coverage tag`);
    if (key.startsWith("p1-")) {
      for (let optionIndex = 0; optionIndex < question.options.length; optionIndex++) {
        if (optionIndex !== question.correctAnswer) {
          const optionCoverages = answerCoverages.get(question.options[optionIndex].trim().toLowerCase());
          assert.ok(!optionCoverages.has(question.coverage), `${key} has more than one correct option for "${question.coverage}"`);
        }
      }
    }
    coverageCounts.set(question.coverage, (coverageCounts.get(question.coverage) || 0) + 1);
    if (!coverageAnswers.has(question.coverage)) {
      coverageAnswers.set(question.coverage, new Set());
    }
    coverageAnswers.get(question.coverage).add(question.options[question.correctAnswer].trim().toLowerCase());
  }

  assert.equal(coverageCounts.size, 10, `${key} should cover ten syllabus subareas`);
  assert.ok(correctIndexCounts.every(count => count >= 15), `${key} should distribute correct choices across all four positions`);
  for (const [coverage, count] of coverageCounts) {
    assert.equal(count, 10, `${key} coverage area "${coverage}" should have ten questions`);
    assert.ok(coverageAnswers.get(coverage).size >= 8, `${key} repeats correct facts in "${coverage}"`);
  }
  for (const half of [questions.slice(0, 50), questions.slice(50)]) {
    const halfCounts = new Map();
    const halfAnswers = new Map();
    const halfCorrectIndexCounts = [0, 0, 0, 0];
    half.forEach(question => {
      halfCounts.set(question.coverage, (halfCounts.get(question.coverage) || 0) + 1);
      halfCorrectIndexCounts[question.correctAnswer]++;
      if (!halfAnswers.has(question.coverage)) {
        halfAnswers.set(question.coverage, new Set());
      }
      halfAnswers.get(question.coverage).add(question.options[question.correctAnswer].trim().toLowerCase());
    });
    assert.equal(halfCounts.size, 10, `${key} sample and dynamic halves should each cover all ten subareas`);
    assert.ok(halfCorrectIndexCounts.every(count => count >= 5), `${key} should distribute correct choices in each test half`);
    for (const [coverage, count] of halfCounts) {
      assert.equal(count, 5, `${key} sample and dynamic halves should be balanced across subareas`);
      assert.ok(halfAnswers.get(coverage).size >= 4, `${key} repeats correct answers in a test half for "${coverage}"`);
    }
  }
}

const inertiaQuestion = pools["p2-u10-t0"].find(question =>
  question.question.startsWith("A reciprocating mass of 0.6 kg")
);
assert.ok(inertiaQuestion, "inertia questions should format decimal mass values cleanly");
assert.match(inertiaQuestion.explanationEn, /0\.6 ×/);
const alternatorQuestion = pools["p2-u17-t0"].find(question =>
  question.question.startsWith("An alternator")
);
assert.ok(alternatorQuestion, "alternator calculation questions should use the correct article");
assert.match(alternatorQuestion.question, /^An alternator/);

const questionPool = pools[topics[0].key].map((question, index) => ({
  ...question,
  id: `test_topic_q${index + 1}`,
  paper: 1
}));
const storage = new Map();
const engineContext = vm.createContext({
  QUESTION_BANK: questionPool,
  EXAM_CONFIGS: [],
  localStorage: {
    getItem: key => storage.get(key) || null,
    setItem: (key, value) => storage.set(key, value)
  },
  window: { dispatchEvent() {} },
  CustomEvent: class {}
});
engineContext.globalThis = engineContext;
vm.runInContext(fs.readFileSync(path.join(root, "js", "examEngine.js"), "utf8"), engineContext);
const engine = vm.runInContext("new AMVIExamEngine()", engineContext);
const sampleQuestionIds = questionPool.slice(0, 50).map(question => question.id);
const dynamicConfig = {
  id: "topic_sample_dynamic_test",
  paper: 1,
  totalQuestions: 50,
  isDynamicUnattempted: true,
  isTopicDynamic: true,
  questionIds: questionPool.map(question => question.id),
  sampleQuestionIds
};
const firstDynamicIds = engine.buildSmartDynamicPaper(dynamicConfig).map(question => question.id);
const secondDynamicIds = engine.buildSmartDynamicPaper(dynamicConfig).map(question => question.id);
const firstDynamicSet = new Set(firstDynamicIds);

assert.equal(firstDynamicIds.length, 50);
assert.equal(new Set(firstDynamicIds).size, 50, "dynamic tests should not repeat a question within an attempt");
assert.ok(firstDynamicIds.every(id => !sampleQuestionIds.includes(id)), "the first dynamic test should differ from the fixed sample");
assert.equal(secondDynamicIds.length, 50);
assert.ok(secondDynamicIds.some(id => !firstDynamicSet.has(id)), "consecutive dynamic attempts should use a different question set");

const savedQuestion = {
  id: "history_question",
  topic: "History",
  question: "Which answer is correct?",
  questionTe: "సరైన సమాధానం ఏది?",
  options: ["A", "B", "C", "D"],
  optionsTe: ["ఎ", "బి", "సి", "డి"],
  correctAnswer: 2,
  explanationEn: "Option C is correct.",
  explanationTe: "సి సరైనది."
};
storage.set("appsc_amvi_exam_history", JSON.stringify([{
  date: "2026-12-17T10:00:00.000Z",
  examTitle: "Legacy attempt",
  netMarks: 10
}]));
assert.equal(engine.saveResultToHistory({
  examTitle: "History mock",
  paper: 1,
  marksPerQuestion: 1,
  negativeMark: 1 / 3,
  netMarks: 0.67,
  maxMarks: 1,
  percentage: 67,
  accuracy: 50,
  correctCount: 1,
  incorrectCount: 1,
  unattemptedCount: 0,
  timeTaken: "00:30",
  totalQuestions: 2,
  detailedEvaluation: [
    { question: savedQuestion, selectedOption: 1, isIncorrect: true },
    { question: savedQuestion, selectedOption: 2, isIncorrect: false }
  ]
}), true, "valid completed attempts should be persisted");

const savedHistory = JSON.parse(storage.get("appsc_amvi_exam_history"));
assert.equal(savedHistory.length, 2, "new attempts should preserve older history entries");
assert.equal(savedHistory[0].examTitle, "History mock");
assert.equal(savedHistory[0].incorrectQuestions.length, 1, "history should retain only missed questions for later review");
assert.equal(savedHistory[0].incorrectQuestions[0].questionNumber, 1);
assert.equal(savedHistory[0].incorrectQuestions[0].selectedOption, 1);
assert.equal(savedHistory[0].incorrectQuestions[0].question.correctAnswer, 2, "history must retain the correct answer for highlighting");
assert.equal(savedHistory[0].incorrectQuestions[0].question.questionTe, savedQuestion.questionTe);
assert.equal(savedHistory[1].examTitle, "Legacy attempt", "summary-only history should remain readable");

const appContext = vm.createContext({
  console,
  window: {},
  document: { addEventListener() {} },
  EXAM_CONFIGS: [{ id: "history-review-test" }]
});
vm.runInContext(fs.readFileSync(path.join(root, "js", "app.js"), "utf8"), appContext);
appContext.reviewItem = {
  question: savedQuestion,
  selectedOption: 1,
  isAttempted: true,
  isCorrect: false,
  isIncorrect: true
};
appContext.reviewSummary = { marksPerQuestion: 1, negativeMark: 1 / 3 };
const reviewMarkup = vm.runInContext("renderSolutionCard(reviewItem, 0, reviewSummary, 1)", appContext);
assert.match(reviewMarkup, /background:#dcfce7; border:1\.5px solid #16a34a/, "the correct option should be highlighted green");
assert.match(reviewMarkup, /background:#fee2e2; border:1\.5px solid #dc2626/, "the saved wrong choice should be highlighted red");
assert.match(reviewMarkup, /Correct Answer/);
assert.match(reviewMarkup, /Your Answer/);

console.log("PASS: 33 bilingual topic pools, dynamic rotation, and date-history wrong-answer review.");
