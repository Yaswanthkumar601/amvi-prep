const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const {
  QUESTION_BANK: coreQuestionBank,
  EXAM_CONFIGS: coreExamConfigs
} = require("../js/questionBank");

const root = path.join(__dirname, "..");
const context = vm.createContext({ console });
context.globalThis = context;

vm.runInContext(fs.readFileSync(path.join(root, "js", "syllabusData.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "officialSyllabus.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "questionBank.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolsPaper1.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolsPaper2.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "topicQuestionPoolQuality.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "modelStyleQuestionPoolsPaper1.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "modelStyleQuestionPoolsPaper2.js"), "utf8"), context);
vm.runInContext(fs.readFileSync(path.join(root, "js", "questionTranslationsTe.js"), "utf8"), context);

const syllabus = vm.runInContext("APPSC_AMVI_DATA.syllabus", context);
const pools = context.AMVI_TOPIC_QUESTION_POOLS;
const modelStylePools = context.AMVI_MODEL_STYLE_QUESTION_POOLS;
const questionTranslations = context.AMVI_QUESTION_TRANSLATIONS_TE;
const coreQuestions = vm.runInContext("QUESTION_BANK", context);
const sourceModelConfigs = coreExamConfigs.filter(config =>
  /^prev_(2012|2019|2023)_p[12]$/.test(config.id)
);
assert.equal(sourceModelConfigs.length, 6, "the repository should define six year-style model sets");
const sourceModelQuestionPapers = new Map();
for (const config of sourceModelConfigs) {
  assert.equal(config.questionIds.length, 150, `${config.id} should contain 150 questions`);
  assert.equal(new Set(config.questionIds).size, 150, `${config.id} should not repeat question IDs`);
  for (const id of config.questionIds) {
    assert.ok(coreQuestionBank.some(question => question.id === id), `${config.id} references missing question ${id}`);
    const papers = sourceModelQuestionPapers.get(id) || new Set();
    papers.add(config.paper);
    sourceModelQuestionPapers.set(id, papers);
  }
}
const sourceModelStems = new Set(coreQuestionBank
  .filter(question => sourceModelQuestionPapers.has(question.id))
  .map(question => question.question.trim().toLowerCase()));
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
assert.equal(Object.keys(modelStylePools).length, topics.length, "each syllabus topic should have a Model-style pool");
const modelStyleQuestionTotal = Object.values(modelStylePools)
  .reduce((total, questions) => total + questions.length, 0);
assert.equal(modelStyleQuestionTotal, 484, "Model-style should include one question per model match plus ten general questions for the unmatched topic");
for (const [poolKey, questions] of Object.entries(modelStylePools)) {
  assert.ok(Array.isArray(questions) && questions.length > 0, `${poolKey} needs Model-style questions`);
  const stems = new Set();
  for (const [index, question] of questions.entries()) {
    assert.ok(question.question && question.question.trim(), `${poolKey} question ${index + 1} needs an English stem`);
    assert.ok(question.questionTe && /[\u0c00-\u0c7f]/.test(question.questionTe), `${poolKey} question ${index + 1} needs a Telugu stem`);
    assert.ok(
      !sourceModelStems.has(question.question.trim().toLowerCase()),
      `${poolKey} question ${index + 1} should be original rather than copied from a repository model set`
    );
    assert.equal(question.options.length, 4, `${poolKey} question ${index + 1} needs four choices`);
    assert.equal(new Set(question.options).size, 4, `${poolKey} question ${index + 1} repeats a choice`);
    assert.equal(question.optionsTe.length, 4, `${poolKey} question ${index + 1} needs four Telugu choices`);
    assert.ok(question.optionsTe.every(option => option.trim()), `${poolKey} question ${index + 1} needs non-empty translated choices`);
    assert.doesNotMatch(question.optionsTe.join(" "), /\?{4}|మొదటి ఎంపిక|రెండవ ఎంపిక|మూడవ ఎంపిక|నాల్గవ ఎంపిక/);
    assert.ok(Number.isInteger(question.correctAnswer) && question.correctAnswer >= 0 && question.correctAnswer < 4);
    assert.ok(question.explanationEn && question.explanationEn.trim(), `${poolKey} question ${index + 1} needs an English explanation`);
    assert.ok(question.explanationTe && /[\u0c00-\u0c7f]/.test(question.explanationTe), `${poolKey} question ${index + 1} needs a Telugu explanation`);
    assert.doesNotMatch(
      question.question,
      /which statement is technically consistent|apply an unrelated operating principle|ignore the stated relation|\b(?:application case|case|inspection|scenario)\s+\d+/i,
      `${poolKey} question ${index + 1} should not use generic filler wording`
    );
    assert.doesNotMatch(
      question.questionTe,
      /సంబంధిత ప్రశ్నకు సరైన ఎంపికను ఎంచుకోండి|ఏ ప్రకటన సాంకేతికంగా సరైనది/,
      `${poolKey} question ${index + 1} needs a Telugu translation specific to its question`
    );
    assert.doesNotMatch(
      question.optionsTe.join(" "),
      /మొదటి ఎంపిక|రెండవ ఎంపిక|మూడవ ఎంపిక|నాల్గవ ఎంపిక/,
      `${poolKey} question ${index + 1} needs translated answer choices, not option placeholders`
    );
    const stem = question.question.trim().toLowerCase();
    assert.ok(!stems.has(stem), `${poolKey} repeats a Model-style question stem`);
    stems.add(stem);
  }
}
assert.equal(
  new Set(modelStylePools["p2-u10-t0"].map(question => question.coverage)).size,
  10,
  "the unmatched Paper-II topic should receive general pattern questions across its ten core concepts"
);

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

const topicAppContext = vm.createContext({
  console,
  window: {},
  document: { addEventListener() {} },
  EXAM_CONFIGS: [
    { id: "app-test-placeholder" },
    ...coreExamConfigs.map(config => ({
      ...config,
      questionIds: config.questionIds && [...config.questionIds]
    }))
  ],
  QUESTION_BANK: coreQuestionBank.map(question => ({ ...question })),
  AMVI_TOPIC_QUESTION_POOLS: pools,
  AMVI_MODEL_STYLE_QUESTION_POOLS: modelStylePools,
  AMVI_QUESTION_TRANSLATIONS_TE: questionTranslations,
  AMVI_STUDY_MATERIAL: { paper1: [], paper2: [] },
  APPSC_AMVI_DATA: vm.runInContext("APPSC_AMVI_DATA", context)
});
topicAppContext.globalThis = topicAppContext;
vm.runInContext(fs.readFileSync(path.join(root, "js", "app.js"), "utf8"), topicAppContext);
const originalConfigCount = topicAppContext.EXAM_CONFIGS.length;
const topicDefinition = syllabus.paper1.units[0].topics[0];
const topicConfigIds = topicAppContext.registerTopicPractice(
  { id: "p1-u1" },
  topicDefinition,
  0,
  1
);
const simpleConfig = topicAppContext.EXAM_CONFIGS.find(config => config.id === topicConfigIds.simple);
const mediumConfig = topicAppContext.EXAM_CONFIGS.find(config => config.id === topicConfigIds.medium);
const depthConfig = topicAppContext.EXAM_CONFIGS.find(config => config.id === topicConfigIds.depth);
assert.ok(simpleConfig && mediumConfig && depthConfig, "each topic should register all three difficulty tests");
assert.equal(simpleConfig.questionIds.length, 50);
assert.equal(mediumConfig.questionIds.length, 50);
assert.equal(topicAppContext.registerTopicPractice(
  { id: "p1-u1" },
  topicDefinition,
  0,
  1
).modelPatternCount, topicConfigIds.modelPatternCount, "matching model-set questions should be added to the topic bank");
assert.ok(
  mediumConfig.questionIds.some(id => /^t\d+_q\d+$/.test(id)),
  "medium should include questions from the repository's model sets"
);
assert.ok(depthConfig.questionIds.length > 100, "in-depth should draw from the expanded topic bank");
assert.equal(depthConfig.totalQuestions, 50);
assert.equal(depthConfig.isDynamicUnattempted, true);
const previousModelConfig = topicAppContext.EXAM_CONFIGS.find(config =>
  config.id === topicConfigIds.previous
);
assert.ok(previousModelConfig, "topics with model matches should get a dedicated Previous Model test");
assert.equal(previousModelConfig.totalQuestions, topicConfigIds.modelPatternCount);
assert.ok(
  previousModelConfig.questionIds.every(id => /^t\d+_q\d+$/.test(id)),
  "Previous Model should contain only questions from the model question bank"
);
assert.ok(
  previousModelConfig.questionIds.every(id =>
    sourceModelQuestionPapers.get(id) && sourceModelQuestionPapers.get(id).has(previousModelConfig.paper)
  ),
  "Previous Model should contain only IDs included in a repository model set for the same paper"
);
assert.equal(previousModelConfig.durationMinutes, topicConfigIds.modelPatternCount);
const modelStyleConfig = topicAppContext.EXAM_CONFIGS.find(config =>
  config.id === topicConfigIds.modelStyle
);
assert.ok(modelStyleConfig, "each topic should register a Model-style test");
assert.equal(modelStyleConfig.totalQuestions, topicConfigIds.modelStyleCount);
assert.equal(modelStyleConfig.questionIds.length, topicConfigIds.modelPatternCount);
const modelStyleBankQuestions = topicAppContext.QUESTION_BANK.filter(question =>
  question.modelStyleTopicPoolKey === topics[0].key
);
assert.equal(modelStyleBankQuestions.length, modelStyleConfig.totalQuestions);
assert.ok(modelStyleBankQuestions.every(question => question.isModelStyleQuestion));
assert.ok(
  modelStyleBankQuestions.every(question => !sourceModelQuestionPapers.has(question.id)),
  "Model-style questions must have distinct IDs and must not be presented as model-set items"
);
assert.ok(
  modelStyleBankQuestions.every(question =>
    /[\u0c00-\u0c7f]/.test(question.questionTe) &&
    question.optionsTe.length === 4 &&
    question.optionsTe.every(option => option.trim()) &&
    /[\u0c00-\u0c7f]/.test(question.explanationTe)
  ),
  "Model-style questions should retain their Telugu content when registered"
);
const authoredTopicQuestions = topicAppContext.QUESTION_BANK.filter(question =>
  question.topicPoolKey === topics[0].key
);
assert.deepEqual(
  Array.from(simpleConfig.questionIds).slice(0, 3),
  authoredTopicQuestions.slice(0, 3).map(question => question.id)
);
const topicMarkup = topicAppContext.createUnitHtml({
  id: "p1-u1",
  title: "Test unit",
  weightage: "Test",
  topics: [topicDefinition]
}, "p1");
assert.match(topicMarkup, /Simple \(50 Qs\)/);
assert.match(topicMarkup, /Medium \(50 Qs\)/);
assert.match(topicMarkup, /In-depth \(50 Qs\)/);
assert.match(topicMarkup, /Previous Model \(\d+ Qs\)/);
assert.match(topicMarkup, /Model-style \(\d+ Qs\)/);
const taggedQuestion = topicAppContext.QUESTION_BANK.find(question => question.id === "t1_q01");
assert.match(topicAppContext.renderModelPatternNote(taggedQuestion), /2023-style/);
assert.match(topicAppContext.renderModelPatternNote(taggedQuestion), /not verified as official AMVI past-paper content/);
let previousModelTestCount = topicConfigIds.previous ? 1 : 0;
let registeredModelStyleQuestionCount = topicConfigIds.modelStyleCount;
let topicWithoutModelQuestions;
for (const { key, paper } of topics.slice(1)) {
  const [, unitId, topicIndex] = /^(p[12]-u\d+)-t(\d+)$/.exec(key);
  const paperKey = paper === 1 ? "paper1" : "paper2";
  const unit = syllabus[paperKey].units.find(candidate => candidate.id === unitId);
  const modeIds = topicAppContext.registerTopicPractice(
    unit,
    unit.topics[Number(topicIndex)],
    Number(topicIndex),
    paper
  );
  if (modeIds.previous) previousModelTestCount++;
  registeredModelStyleQuestionCount += modeIds.modelStyleCount;
  assert.equal(
    modeIds.modelStyleCount,
    modeIds.modelPatternCount || (key === "p2-u10-t0" ? 10 : 0),
    `${key} should have one Model-style question per match or ten general questions if unmatched`
  );
  if (key === "p2-u10-t0") {
    topicWithoutModelQuestions = { unit, modeIds };
  }
}
assert.equal(
  topicAppContext.EXAM_CONFIGS.length - originalConfigCount,
  topics.length * 4 + previousModelTestCount
);
assert.equal(registeredModelStyleQuestionCount, modelStyleQuestionTotal);
for (const config of topicAppContext.EXAM_CONFIGS.filter(candidate =>
  candidate.id.endsWith("_previous_model")
)) {
  assert.ok(
    config.questionIds.every(id =>
      sourceModelQuestionPapers.get(id) && sourceModelQuestionPapers.get(id).has(config.paper)
    ),
    `${config.id} should only contain questions included in a repository model set for that paper`
  );
}
assert.equal(topicAppContext.QUESTION_BANK.length, coreQuestionBank.length + topics.length * 100 + modelStyleQuestionTotal);
assert.equal(topicWithoutModelQuestions.modeIds.previous, null);
const noModelMarkup = topicAppContext.createUnitHtml(topicWithoutModelQuestions.unit, "p2");
assert.match(noModelMarkup, /Previous Model \(0 Qs\)/);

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

console.log("PASS: 33 bilingual topic pools, matched Previous Model sets, original bilingual Model-style tests, dynamic rotation, and date-history review.");
