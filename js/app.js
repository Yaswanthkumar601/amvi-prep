/**
 * APPSC AMVI Application Controller
 * Handles UI interactions, tab routing, study material documentation rendering,
 * syllabus tracking, CBT simulation, previous papers launcher, and bilingual solution rendering.
 */

document.addEventListener("DOMContentLoaded", () => {
  initTabs();
  renderStudyDocumentation();
  renderSyllabusAccordions();
  renderPreviousPapers();
  renderFormulaCards();
  initExamLauncher();
  initCbtControls();
  initLanguageSelector();
  initResultsFilter();
  initExamHistory();
});

const MODEL_SET_PATTERN_YEARS = new Map();
EXAM_CONFIGS.forEach(config => {
  const yearMatch = /^prev_(\d{4})_/.exec(config.id);
  if (!yearMatch || !Array.isArray(config.questionIds)) return;

  config.questionIds.forEach(questionId => {
    const years = MODEL_SET_PATTERN_YEARS.get(questionId) || [];
    if (!years.includes(yearMatch[1])) {
      MODEL_SET_PATTERN_YEARS.set(questionId, [...years, yearMatch[1]]);
    }
  });
});

// =========================================================================
// 1. TAB ROUTING & NAVIGATION
// =========================================================================
function initTabs() {
  const tabButtons = document.querySelectorAll(".nav-tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      const targetTabId = btn.getAttribute("data-tab");
      switchTab(targetTabId);
    });
  });
}

function switchTab(targetTabId) {
  const tabButtons = document.querySelectorAll(".nav-tab-btn");
  const tabPanes = document.querySelectorAll(".tab-pane");

  tabButtons.forEach(b => {
    if (b.getAttribute("data-tab") === targetTabId) {
      b.classList.add("active");
    } else {
      b.classList.remove("active");
    }
  });

  tabPanes.forEach(pane => {
    if (pane.id === targetTabId) {
      pane.classList.add("active");
    } else {
      pane.classList.remove("active");
    }
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// 2. IN-DEPTH STUDY DOCUMENTATION RENDERING (PHASE 1 & PHASE 2)
// =========================================================================
function renderStudyDocumentation() {
  const p1DocsContainer = document.getElementById("p1-docs-view");
  const p2DocsContainer = document.getElementById("p2-docs-view");

  if (p1DocsContainer && AMVI_STUDY_MATERIAL.paper1) {
    p1DocsContainer.innerHTML = AMVI_STUDY_MATERIAL.paper1.map(doc => createDocCardHtml(doc, "p1")).join("");
  }

  if (p2DocsContainer && AMVI_STUDY_MATERIAL.paper2) {
    p2DocsContainer.innerHTML = AMVI_STUDY_MATERIAL.paper2.map(doc => createDocCardHtml(doc, "p2")).join("");
  }
}

function createDocCardHtml(doc, prefix) {
  const conceptsHtml = doc.keyConcepts.map(c => `
    <div style="margin-bottom:16px;">
      <h5 style="color:var(--primary-dark); font-size:1.02rem; margin-bottom:6px; font-weight:700;">${c.heading}</h5>
      <p style="font-size:0.92rem; color:#334155; line-height:1.7; white-space:pre-line;">${c.content}</p>
    </div>
  `).join("");

  const pointersHtml = doc.examPointers.map(p => `
    <li style="margin-bottom:6px; position:relative; padding-left:22px; font-size:0.9rem; color:#0f172a;">
      <span style="position:absolute; left:0; color:#d97706; font-weight:bold;">★</span>
      ${p}
    </li>
  `).join("");

  const borderColor = prefix === "p1" ? "var(--primary)" : "var(--secondary)";

  return `
    <div class="card" style="border-left:5px solid ${borderColor}; margin-bottom:24px;">
      <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
        <h3 style="font-size:1.22rem; color:var(--primary-dark); margin:0;">${doc.title}</h3>
        <span class="badge-tag" style="background:#e0f2fe; color:#0369a1; font-weight:700;">📖 Study Notes & Concepts</span>
      </div>
      <p style="font-size:0.92rem; color:var(--text-secondary); margin-bottom:18px; font-style:italic;">
        ${doc.overview}
      </p>

      <div style="background:#fafafa; border:1px solid #e2e8f0; border-radius:var(--radius-sm); padding:18px; margin-bottom:18px;">
        ${conceptsHtml}
      </div>

      <div style="background:#fffbeb; border:1.5px solid #fde68a; border-radius:var(--radius-sm); padding:14px 18px;">
        <strong style="display:block; color:#b45309; font-size:0.9rem; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:8px;">
          🎯 High-Yield APPSC Exam Pointers
        </strong>
        <ul style="list-style:none; padding-left:0; margin:0;">
          ${pointersHtml}
        </ul>
      </div>
    </div>
  `;
}

// Toggle between In-Depth Docs and Checklist
window.togglePaperView = function(paperPrefix, viewType) {
  const docsView = document.getElementById(`${paperPrefix}-docs-view`);
  const checklistView = document.getElementById(`${paperPrefix}-checklist-view`);
  const btnDocs = document.getElementById(`btn-${paperPrefix}-view-docs`);
  const btnChecklist = document.getElementById(`btn-${paperPrefix}-view-checklist`);

  if (viewType === 'docs') {
    docsView.style.display = 'block';
    checklistView.style.display = 'none';
    btnDocs.classList.add('active');
    btnChecklist.classList.remove('active');
  } else {
    docsView.style.display = 'none';
    checklistView.style.display = 'block';
    btnDocs.classList.remove('active');
    btnChecklist.classList.add('active');
  }
};

// =========================================================================
// 3. SYLLABUS CHECKLIST RENDERING & LOCALSTORAGE
// =========================================================================
function renderSyllabusAccordions() {
  const p1Container = document.getElementById("p1-syllabus-accordion-container");
  const p2Container = document.getElementById("p2-syllabus-accordion-container");

  if (p1Container) {
    p1Container.innerHTML = APPSC_AMVI_DATA.syllabus.paper1.units.map(unit => createUnitHtml(unit, "p1")).join("");
  }
  if (p2Container) {
    p2Container.innerHTML = APPSC_AMVI_DATA.syllabus.paper2.units.map(unit => createUnitHtml(unit, "p2")).join("");
  }

  // Bind accordion toggles
  document.querySelectorAll(".unit-header").forEach(header => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      const isAlreadyActive = header.classList.contains("active");
      header.classList.toggle("active", !isAlreadyActive);
      content.classList.toggle("active", !isAlreadyActive);
    });
  });

  // Bind topic checkbox progress
  document.querySelectorAll(".topic-checkbox").forEach(chk => {
    chk.addEventListener("change", (e) => {
      saveTopicState(e.target.dataset.topicId, e.target.checked);
      updateSyllabusProgress();
    });
  });

  loadSavedTopics();
  updateSyllabusProgress();
}

function createUnitHtml(unit, paperPrefix) {
  const topicsHtml = unit.topics.map((t, idx) => {
    const topicId = `${unit.id}-t${idx}`;
    const topicTitle = typeof t === "string" ? t : t.title;
    const paperNumber = paperPrefix === "p1" ? 1 : 2;
    const examIds = registerTopicPractice(unit, t, idx, paperNumber);
    const videoUrl = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${topicTitle} APPSC AMVI`)}`;
    const modelPatternCount = examIds.modelPatternCount;
    return `
      <li class="syllabus-topic-row">
        <div class="syllabus-topic-check">
          <input type="checkbox" class="topic-checkbox" data-topic-id="${topicId}" data-paper="${paperPrefix}" id="${topicId}">
          <label for="${topicId}">${topicTitle}</label>
        </div>
        <div class="topic-resource-links">
          <a href="${videoUrl}" target="_blank" rel="noopener noreferrer">▶ Video search</a>
          <button type="button" class="topic-practice-btn" onclick="launchExamDirect('${examIds.simple}')">Simple (50 Qs)</button>
          <button type="button" class="topic-practice-btn topic-medium-btn" onclick="launchExamDirect('${examIds.medium}')">Medium (50 Qs)</button>
          <button type="button" class="topic-practice-btn topic-dynamic-btn" onclick="launchExamDirect('${examIds.depth}')">In-depth (50 Qs)</button>
          ${examIds.previous
            ? `<button type="button" class="topic-practice-btn topic-previous-model-btn" onclick="launchExamDirect('${examIds.previous}')">Previous Model (${modelPatternCount} Qs)</button>`
            : `<button type="button" class="topic-practice-btn topic-previous-model-btn" disabled title="No matching questions in the repository's model sets">Previous Model (0 Qs)</button>`}
          <button type="button" class="topic-practice-btn topic-model-style-btn" onclick="launchExamDirect('${examIds.modelStyle}')">Model-style (${examIds.modelStyleCount} Qs)</button>
        </div>
      </li>
    `;
  }).join("");

  // Retrieve matching In-Depth Study Material for this unit
  const docList = paperPrefix === "p1" ? AMVI_STUDY_MATERIAL.paper1 : AMVI_STUDY_MATERIAL.paper2;
  const doc = docList ? docList.find(d => d.unitId === (unit.studyMaterialUnitId || unit.id)) : null;

  let inDepthDropdownHtml = "";
  if (doc) {
    const conceptsHtml = doc.keyConcepts.map(c => `
      <div style="margin-bottom:14px;">
        <h6 style="color:var(--primary-dark); font-size:0.95rem; font-weight:700; margin-bottom:4px;">${c.heading}</h6>
        <p style="font-size:0.88rem; color:#334155; line-height:1.65; white-space:pre-line; margin:0;">${c.content}</p>
      </div>
    `).join("");

    const pointersHtml = doc.examPointers.map(p => `
      <li style="margin-bottom:6px; position:relative; padding-left:20px; font-size:0.88rem; color:#0f172a;">
        <span style="position:absolute; left:0; color:#d97706; font-weight:bold;">★</span>
        ${p}
      </li>
    `).join("");

    inDepthDropdownHtml = `
      <details class="unit-indepth-details" style="margin-top:14px; border:1px solid #cbd5e1; border-radius:var(--radius-sm); background:#f8fafc; padding:12px 16px;">
        <summary style="cursor:pointer; font-weight:700; color:var(--primary-dark); font-size:0.95rem; display:flex; align-items:center; gap:8px;">
          <span>📖 View In-Depth Concepts & High-Yield Exam Points (Click to Expand)</span>
        </summary>
        <div style="margin-top:14px; padding-top:12px; border-top:1px solid #e2e8f0;">
          <p style="font-size:0.88rem; color:var(--text-secondary); margin-bottom:12px; font-style:italic;">${doc.overview}</p>
          <div style="background:#ffffff; border:1px solid #e2e8f0; border-radius:6px; padding:14px; margin-bottom:14px;">
            ${conceptsHtml}
          </div>
          <div style="background:#fffbeb; border:1.5px solid #fde68a; border-radius:6px; padding:12px 16px;">
            <strong style="display:block; color:#b45309; font-size:0.85rem; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:6px;">
              🎯 High-Yield APPSC Exam Pointers
            </strong>
            <ul style="list-style:none; padding-left:0; margin:0;">
              ${pointersHtml}
            </ul>
          </div>
        </div>
      </details>
    `;
  }

  return `
    <div class="unit-accordion">
      <div class="unit-header">
        <div class="unit-title-group">
          <span class="unit-index-badge">${unit.id.toUpperCase()}</span>
          <span style="font-weight:600; color:#1e293b; font-size:1.02rem;">${unit.title}</span>
        </div>
        <div style="display:flex; align-items:center; gap:10px;">
          <span class="unit-weightage-pill">📍 ${unit.weightage}</span>
          <span style="font-size:0.85rem; color:var(--text-secondary);">▼</span>
        </div>
      </div>
      <div class="unit-content">
        <div style="margin-bottom:12px;">
          <strong style="display:block; font-size:0.85rem; text-transform:uppercase; color:var(--text-secondary); margin-bottom:8px;">Syllabus Checklist:</strong>
          <ul style="list-style:none; padding-left:0; margin:0;">
            ${topicsHtml}
          </ul>
        </div>

        ${inDepthDropdownHtml}

      </div>
    </div>
  `;
}

function registerTopicPractice(unit, topic, topicIndex, paper) {
  const topicTitle = typeof topic === "string" ? topic : topic.title;
  const poolKey = `${unit.id}-t${topicIndex}`;
  const baseId = `topic_${unit.id.replace(/-/g, "_")}_${topicIndex}`;
  const simpleId = `${baseId}_simple`;
  const mediumId = `${baseId}_medium`;
  const depthId = `${baseId}_depth`;
  const previousModelId = `${baseId}_previous_model`;
  const marksPerQuestion = paper === 2 ? 2 : 1;
  const questionIdPrefix = `${baseId}_q`;
  const authoredPool = globalThis.AMVI_TOPIC_QUESTION_POOLS &&
    globalThis.AMVI_TOPIC_QUESTION_POOLS[poolKey];
  const modelStylePool = globalThis.AMVI_MODEL_STYLE_QUESTION_POOLS &&
    globalThis.AMVI_MODEL_STYLE_QUESTION_POOLS[poolKey];

  if (!Array.isArray(authoredPool) || authoredPool.length !== 100) {
    throw new Error(`Expected exactly 100 authored questions for ${poolKey}.`);
  }
  if (!Array.isArray(modelStylePool) || modelStylePool.length === 0) {
    throw new Error(`Expected model-style questions for ${poolKey}.`);
  }

  let topicQuestions = QUESTION_BANK.filter(q => q.topicPoolKey === poolKey);
  if (topicQuestions.length === 0) {
    topicQuestions = authoredPool.map((question, index) => {
      const questionId = `${questionIdPrefix}${String(index + 1).padStart(3, "0")}`;
      const translation = globalThis.AMVI_QUESTION_TRANSLATIONS_TE &&
        globalThis.AMVI_QUESTION_TRANSLATIONS_TE[questionId];
      if (!translation || !translation.question || !Array.isArray(translation.options) ||
        translation.options.length !== question.options.length) {
        throw new Error(`Missing Telugu question or answer translations for ${questionId}.`);
      }
      return {
        ...question,
        id: questionId,
        questionTe: translation.question,
        optionsTe: translation.options,
        paper,
        unit: unit.id.replace(/-/g, "_"),
        topic: topicTitle,
        topicPoolKey: poolKey
      };
    });
    QUESTION_BANK.push(...topicQuestions);
  } else if (topicQuestions.length !== 100) {
    throw new Error(`Expected 100 loaded questions for ${poolKey}; found ${topicQuestions.length}.`);
  }

  let modelStyleQuestions = QUESTION_BANK.filter(question =>
    question.modelStyleTopicPoolKey === poolKey
  );
  if (modelStyleQuestions.length === 0) {
    modelStyleQuestions = modelStylePool.map((question, index) => {
      if (
        !question ||
        typeof question.question !== "string" ||
        !question.question.trim() ||
        typeof question.questionTe !== "string" ||
        !/[\u0c00-\u0c7f]/.test(question.questionTe) ||
        !Array.isArray(question.options) ||
        question.options.length !== 4 ||
        question.options.some(option => typeof option !== "string" || !option.trim()) ||
        new Set(question.options).size !== question.options.length ||
        !Array.isArray(question.optionsTe) ||
        question.optionsTe.length !== question.options.length ||
        question.optionsTe.some(option => typeof option !== "string" || !option.trim()) ||
        !Number.isInteger(question.correctAnswer) ||
        question.correctAnswer < 0 ||
        question.correctAnswer >= question.options.length ||
        typeof question.explanationEn !== "string" ||
        !question.explanationEn.trim() ||
        typeof question.explanationTe !== "string" ||
        !/[\u0c00-\u0c7f]/.test(question.explanationTe) ||
        typeof question.coverage !== "string" ||
        !question.coverage.trim()
      ) {
        throw new Error(`Invalid bilingual model-style question ${index + 1} for ${poolKey}.`);
      }
      return {
        ...question,
        id: `${baseId}_ms_q${String(index + 1).padStart(3, "0")}`,
        paper,
        unit: unit.id.replace(/-/g, "_"),
        topic: topicTitle,
        modelStyleTopicPoolKey: poolKey,
        isModelStyleQuestion: true
      };
    });
    QUESTION_BANK.push(...modelStyleQuestions);
  } else if (modelStyleQuestions.length !== modelStylePool.length) {
    throw new Error(`Expected ${modelStylePool.length} model-style questions for ${poolKey}; found ${modelStyleQuestions.length}.`);
  }

  const questionIds = topicQuestions.map(q => q.id);
  const modelPatternQuestions = getTopicModelPatternQuestions(unit.id, topic, paper)
    .filter(question => !questionIds.includes(question.id));
  const modelPatternQuestionIds = modelPatternQuestions.map(question => question.id);
  const modelStyleQuestionIds = modelStyleQuestions.map(question => question.id);
  const expandedQuestionIds = [...questionIds, ...modelPatternQuestionIds, ...modelStyleQuestionIds];
  const mediumQuestionIds = Array.from(new Set([
    ...modelPatternQuestionIds,
    ...questionIds.slice(50)
  ])).slice(0, 50);
  const testModes = [
    {
      id: simpleId,
      label: "Simple",
      questionIds: questionIds.slice(0, 50),
      description: "Fixed first half of the existing 100-question topic bank."
    },
    {
      id: mediumId,
      label: "Medium",
      questionIds: mediumQuestionIds,
      description: "Related questions from the repository's year-style model sets, filled with questions from the topic bank."
    },
    {
      id: depthId,
      label: "In-depth",
      questionIds: expandedQuestionIds,
      description: "A rotating 50-question selection from the topic bank and matching year-style model-set questions.",
      isDynamic: true
    }
  ];
  if (modelPatternQuestionIds.length > 0) {
    testModes.push({
      id: previousModelId,
      label: "Previous Model",
      questionIds: modelPatternQuestionIds,
      totalQuestions: modelPatternQuestionIds.length,
      durationMinutes: modelPatternQuestionIds.length,
      description: "Only questions matched to the repository's year-style model sets. These sets are unverified and are not authenticated APPSC AMVI past papers."
    });
  }
  testModes.push({
    id: `${baseId}_model_style`,
    label: "Model-style",
    questionIds: modelStyleQuestionIds,
    totalQuestions: modelStyleQuestionIds.length,
    durationMinutes: modelStyleQuestionIds.length,
    description: "Original topic-focused practice questions inspired by repository question patterns; not questions verified against historical APPSC papers."
  });

  testModes.forEach(mode => {
    if (EXAM_CONFIGS.some(config => config.id === mode.id)) {
      return;
    }
    const totalQuestions = mode.totalQuestions || 50;
    EXAM_CONFIGS.push({
      id: mode.id,
      title: `${mode.label}: ${topicTitle}`,
      badge: `${mode.label} topic test (${totalQuestions} Qs)`,
      paper,
      topicTitle,
      standard: paper === 1 ? "Degree Standard" : "Diploma Standard",
      durationMinutes: mode.durationMinutes || 50,
      totalQuestions,
      totalMarks: totalQuestions * marksPerQuestion,
      marksPerQuestion,
      negativeMark: marksPerQuestion / 3,
      description: mode.description,
      questionIds: mode.questionIds,
      isTopicDynamic: Boolean(mode.isDynamic),
      isDynamicUnattempted: Boolean(mode.isDynamic)
    });
  });

  return {
    simple: simpleId,
    medium: mediumId,
    depth: depthId,
    previous: modelPatternQuestionIds.length > 0 ? previousModelId : null,
    modelPatternCount: modelPatternQuestions.length,
    modelStyle: `${baseId}_model_style`,
    modelStyleCount: modelStyleQuestionIds.length
  };
}

function getTopicModelPatternQuestions(unitId, topic, paper) {
  const paperKey = paper === 1 ? "paper1" : "paper2";
  const syllabusUnit = APPSC_AMVI_DATA.syllabus[paperKey].units.find(unit => unit.id === unitId);
  if (!syllabusUnit) {
    throw new Error(`Could not find official syllabus unit ${unitId}.`);
  }

  const allowedTopics = new Set(syllabusUnit.practiceTopics || []);
  const matchTerms = typeof topic === "string" ? [] : (topic.match || []);
  if (allowedTopics.size === 0 || matchTerms.length === 0) return [];

  const normalizedTerms = matchTerms.map(term => term.toLowerCase());
  return QUESTION_BANK.filter(question => {
    if (
      question.paper !== paper ||
      !MODEL_SET_PATTERN_YEARS.has(question.id) ||
      !allowedTopics.has(question.topic)
    ) {
      return false;
    }

    const searchableText = [
      question.question,
      question.explanationEn,
      ...(question.options || [])
    ].join(" ").toLowerCase();
    return normalizedTerms.some(term => searchableText.includes(term));
  });
}

function renderModelPatternNote(question) {
  if (question && question.isModelStyleQuestion) {
    const english = "Original model-style practice question; not verified as content from an official historical APPSC paper.";
    const telugu = "కొత్త మోడల్-శైలి అభ్యాస ప్రశ్న; అధికారిక APPSC పాత ప్రశ్నాపత్రం నుండి తీసుకున్నదిగా ధృవీకరించబడలేదు.";
    return `<div class="model-style-note">${renderBilingualText(english, telugu, "model-style-language-content")}</div>`;
  }
  const years = question && MODEL_SET_PATTERN_YEARS.get(question.id);
  if (!years || years.length === 0) return "";

  const yearLabel = years.map(year => `${year}-style`).join(", ");
  const english = `Model-set pattern: included in the repository's ${yearLabel} practice set(s); not verified as official AMVI past-paper content.`;
  const telugu = `మోడల్ సెట్ నమూనా: ${yearLabel} ప్రాక్టీస్ సెట్లలో చేర్చబడింది; ఇది అధికారిక AMVI పాత ప్రశ్న అని ధృవీకరించబడలేదు.`;
  return `<div class="model-pattern-note">${renderBilingualText(english, telugu, "model-pattern-language-content")}</div>`;
}

function saveTopicState(topicId, isChecked) {
  const saved = JSON.parse(localStorage.getItem("appsc_amvi_syllabus_checked_v2") || "{}");
  saved[topicId] = isChecked;
  localStorage.setItem("appsc_amvi_syllabus_checked_v2", JSON.stringify(saved));
}

function loadSavedTopics() {
  const saved = JSON.parse(localStorage.getItem("appsc_amvi_syllabus_checked_v2") || "{}");
  document.querySelectorAll(".topic-checkbox").forEach(chk => {
    if (saved[chk.dataset.topicId]) {
      chk.checked = true;
    }
  });
}

function updateSyllabusProgress() {
  ["p1", "p2"].forEach(prefix => {
    const all = document.querySelectorAll(`.topic-checkbox[data-paper="${prefix}"]`);
    const checked = document.querySelectorAll(`.topic-checkbox[data-paper="${prefix}"]:checked`);
    const pct = all.length > 0 ? Math.round((checked.length / all.length) * 100) : 0;
    const elem = document.getElementById(`${prefix}-progress-pct`);
    if (elem) elem.textContent = `${pct}%`;
  });
}

// =========================================================================
// 4. PREVIOUS PAPERS & DIRECT LAUNCHER
// =========================================================================
function renderPreviousPapers() {
  const container = document.getElementById("previous-papers-container");
  if (!container) return;

  container.innerHTML = APPSC_AMVI_DATA.previousPapers.map(paper => {
    const p1Id = `prev_${paper.year}_p1`;
    const p2Id = `prev_${paper.year}_p2`;
    return `
      <div class="card" style="border-top:4px solid var(--primary); display:flex; flex-direction:column; justify-content:space-between;">
        <div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="background:var(--primary); color:#fff; font-size:0.8rem; font-weight:700; padding:3px 10px; border-radius:12px;">${paper.year}-style model set • not verified official</span>
            <small style="color:var(--text-secondary);">${paper.examDate}</small>
          </div>
          <h3 style="font-size:1.1rem; color:var(--primary-dark); margin-bottom:8px;">${paper.title}</h3>
          <div style="margin-bottom:16px;">
            <strong style="font-size:0.8rem; text-transform:uppercase; color:var(--text-secondary);">Included practice topics:</strong>
            <div style="display:flex; flex-wrap:wrap; gap:6px; margin-top:6px;">
              ${paper.keyTopics.map(t => `<span style="background:#e0e7ff; color:#3730a3; font-size:0.75rem; font-weight:600; padding:2px 8px; border-radius:10px;">${t}</span>`).join("")}
            </div>
          </div>
        </div>

        <div style="display:flex; flex-direction:column; gap:8px; margin-top:10px;">
          <button class="btn-primary" onclick="launchExamDirect('${p1Id}')" style="width:100%; justify-content:center; padding:10px; font-size:0.88rem;">
            🚀 Practice ${paper.year}-style Paper-I model set
          </button>
          <button class="btn-primary" onclick="launchExamDirect('${p2Id}')" style="width:100%; justify-content:center; padding:10px; font-size:0.88rem; background:var(--secondary); border-color:var(--secondary);">
            ⚙️ Practice ${paper.year}-style Paper-II model set
          </button>
        </div>
      </div>
    `;
  }).join("");
}

window.launchExamDirect = function(examConfigId) {
  selectedExamConfigId = examConfigId;
  switchTab("tab-mock-exams");
  startExamSession(examConfigId);
};

function renderFormulaCards() {
  const container = document.getElementById("formulas-container");
  if (!container) return;

  container.innerHTML = APPSC_AMVI_DATA.formulaSheet.map(item => `
    <div class="card" style="border-left:5px solid var(--secondary);">
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
        <span style="font-size:0.78rem; text-transform:uppercase; color:var(--text-secondary); font-weight:700;">${item.category}</span>
      </div>
      <h4 style="color:var(--primary-dark); font-size:1.05rem; margin-bottom:8px;">${item.title}</h4>
      <div style="background:#f1f5f9; padding:12px; border-radius:var(--radius-sm); font-family:monospace; font-size:1.05rem; font-weight:700; color:#0f172a; margin-bottom:10px; overflow-x:auto;">
        ${item.formula}
      </div>
      <p style="font-size:0.86rem; color:#475569; line-height:1.6;">${item.description}</p>
    </div>
  `).join("");
}

// =========================================================================
// 5. MOCK EXAM LAUNCHER & CBT CONTROLS
// =========================================================================
let selectedExamConfigId = EXAM_CONFIGS[0].id;
let currentExamFilter = "mocks";

window.filterExamCards = function(category) {
  currentExamFilter = category;
  ["mocks", "smart", "prev", "units", "all"].forEach(cat => {
    const btn = document.getElementById(`btn-filter-${cat}`);
    if (btn) btn.classList.toggle("active", cat === category);
  });
  renderExamCards();
};

function renderExamCards() {
  const listElem = document.getElementById("exam-selection-list");
  if (!listElem) return;

  let filteredExams = [];
  if (currentExamFilter === "mocks") {
    filteredExams = EXAM_CONFIGS.filter(e => e.id.startsWith("test_"));
  } else if (currentExamFilter === "smart") {
    filteredExams = EXAM_CONFIGS.filter(e => e.isDynamicUnattempted);
  } else if (currentExamFilter === "prev") {
    filteredExams = EXAM_CONFIGS.filter(e => e.id.startsWith("prev_"));
  } else if (currentExamFilter === "units") {
    filteredExams = EXAM_CONFIGS.filter(e => e.id.startsWith("topic_"));
  } else {
    filteredExams = EXAM_CONFIGS.filter(e => !e.id.startsWith("unit_"));
  }

  listElem.innerHTML = filteredExams.map((exam, idx) => {
    const isSelected = exam.id === selectedExamConfigId || (idx === 0 && !filteredExams.some(e => e.id === selectedExamConfigId));
    return `
      <div class="exam-choice-btn ${isSelected ? 'selected' : ''}" data-exam-id="${exam.id}">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
          <div class="exam-choice-title" style="margin:0; font-size:1.02rem;">${exam.title}</div>
          <span style="background:${exam.isDynamicUnattempted ? '#dcfce7' : (exam.id.startsWith('test_') ? '#e0f2fe' : '#e0e7ff')}; color:${exam.isDynamicUnattempted ? '#15803d' : (exam.id.startsWith('test_') ? '#0369a1' : '#3730a3')}; font-size:0.75rem; font-weight:700; padding:3px 10px; border-radius:12px;">
            ${exam.badge || 'Mock'}
          </span>
        </div>
        <div class="exam-choice-meta" style="color:#475569; font-weight:600;">
          ⏱️ ${exam.durationMinutes || exam.duration} Mins • 📝 ${exam.totalQuestions} Questions •
          ${exam.totalMarks || exam.totalQuestions * (exam.marksPerQuestion || 1)} Marks •
          ⚖️ Negative: -${(exam.negativeMark || (exam.marksPerQuestion || 1) / 3).toFixed(2)}
        </div>
        <p style="font-size:0.84rem; color:#64748b; margin-top:8px; line-height:1.5;">${exam.description}</p>
      </div>
    `;
  }).join("");

  if (!filteredExams.some(e => e.id === selectedExamConfigId) && filteredExams.length > 0) {
    selectedExamConfigId = filteredExams[0].id;
  }

  document.querySelectorAll(".exam-choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".exam-choice-btn").forEach(b => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedExamConfigId = btn.getAttribute("data-exam-id");
    });
  });
}

function initExamLauncher() {
  renderExamCards();

  const startBtn = document.getElementById("btn-start-exam");
  if (startBtn) {
    startBtn.addEventListener("click", () => {
      startExamSession(selectedExamConfigId);
    });
  }
}

function startExamSession(examId) {
  examEngine.startExam(examId);

  // Switch UI views
  document.getElementById("cbt-launcher").style.display = "none";
  document.getElementById("cbt-active-screen").style.display = "block";
  const timerElem = document.getElementById("cbt-timer");
  timerElem.textContent = examEngine.formatTime(examEngine.remainingSeconds);
  timerElem.classList.remove("low-time");

  renderCurrentQuestion();
  renderQuestionPalette();
}

function initCbtControls() {
  // Timer tick listener
  window.addEventListener("exam-timer-tick", (e) => {
    const timerElem = document.getElementById("cbt-timer");
    if (timerElem) {
      timerElem.textContent = e.detail.formatted;
      timerElem.classList.toggle("low-time", e.detail.isLowTime);
    }
  });

  // Action buttons
  document.getElementById("btn-save-next").addEventListener("click", () => {
    examEngine.saveAndNext();
    renderCurrentQuestion();
    renderQuestionPalette();
  });

  document.getElementById("btn-clear-response").addEventListener("click", () => {
    examEngine.clearResponse();
    renderCurrentQuestion();
    renderQuestionPalette();
  });

  document.getElementById("btn-mark-review").addEventListener("click", () => {
    examEngine.markForReviewAndNext();
    renderCurrentQuestion();
    renderQuestionPalette();
  });

  document.getElementById("btn-prev-q").addEventListener("click", () => {
    examEngine.goToPrevious();
    renderCurrentQuestion();
    renderQuestionPalette();
  });

  // Submit Modal Controls
  const modal = document.getElementById("submit-confirm-modal");
  document.getElementById("btn-trigger-submit").addEventListener("click", () => {
    const summary = examEngine.getSummaryCounts();
    document.getElementById("modal-summary-answered").textContent = summary.answered + summary.answeredAndMarked;
    document.getElementById("modal-summary-not-answered").textContent = summary.notAnswered;
    document.getElementById("modal-summary-marked").textContent = summary.marked;
    document.getElementById("modal-summary-not-visited").textContent = summary.notVisited;
    modal.style.display = "flex";
  });

  document.getElementById("btn-modal-cancel").addEventListener("click", () => {
    modal.style.display = "none";
  });

  document.getElementById("btn-modal-confirm").addEventListener("click", () => {
    modal.style.display = "none";
    examEngine.submitExam(false);
  });

  // Exam submitted event handler
  window.addEventListener("exam-submitted", (e) => {
    displayResults(e.detail);
  });

  // Retake exam button in results pane
  document.getElementById("btn-retake-exam").addEventListener("click", () => {
    document.getElementById("cbt-launcher").style.display = "block";
    document.getElementById("cbt-active-screen").style.display = "none";
    switchTab("tab-mock-exams");
  });
}

function renderCurrentQuestion() {
  const q = examEngine.getCurrentQuestion();
  if (!q) return;

  const state = examEngine.getCurrentState();
  const currentIdx = examEngine.currentIndex;
  const displayTopic = examEngine.currentExamConfig.topicTitle || q.topic || q.category || "Practice";

  document.getElementById("cbt-current-q-num").textContent = `Question ${currentIdx + 1} of ${examEngine.questions.length}`;
  document.getElementById("cbt-q-category").textContent = `[${displayTopic}]`;
  const marksPerQuestion = examEngine.currentExamConfig.marksPerQuestion || 1;
  document.getElementById("cbt-positive-marks").textContent = `+${marksPerQuestion.toFixed(2)}`;
  document.getElementById("cbt-negative-marks").textContent = `-${(examEngine.currentExamConfig.negativeMark || marksPerQuestion / 3).toFixed(2)}`;
  document.getElementById("cbt-question-text").innerHTML =
    renderBilingualText(q.question, q.questionTe, "question-language-content");
  document.getElementById("cbt-question-text").innerHTML += renderModelPatternNote(q);

  // Render options
  const optionsWrapper = document.getElementById("cbt-options-wrapper");
  optionsWrapper.innerHTML = q.options.map((opt, optIdx) => {
    const isSelected = state && state.selectedOption === optIdx;
    const optionTe = q.optionsTe && q.optionsTe[optIdx];
    return `
      <div class="option-item ${isSelected ? 'selected' : ''}" onclick="selectExamOption(${optIdx})">
        <input type="radio" name="cbt_option" class="option-radio" value="${optIdx}" ${isSelected ? 'checked' : ''}>
        <label class="option-label">
          <strong>${String.fromCharCode(65 + optIdx)}.</strong>
          ${renderBilingualText(opt, optionTe, "option-language-content")}
        </label>
      </div>
    `;
  }).join("");

  // Disable Prev on first question
  document.getElementById("btn-prev-q").disabled = currentIdx === 0;
}

window.selectExamOption = function(optionIndex) {
  examEngine.selectOption(optionIndex);
  renderCurrentQuestion();
  renderQuestionPalette();
};

function renderQuestionPalette() {
  const grid = document.getElementById("cbt-palette-grid");
  if (!grid) return;

  grid.innerHTML = examEngine.questions.map((q, idx) => {
    const resp = examEngine.userResponses[q.id];
    const isCurrent = idx === examEngine.currentIndex;
    let statusClass = "palette-not-visited";

    if (resp) {
      if (resp.status === "answered") statusClass = "palette-answered";
      else if (resp.status === "not-answered") statusClass = "palette-not-answered";
      else if (resp.status === "marked-for-review") statusClass = "palette-marked";
      else if (resp.status === "answered-and-marked") statusClass = "palette-answered-marked";
    }

    return `
      <button class="palette-cell ${statusClass} ${isCurrent ? 'current-q' : ''}" onclick="jumpToExamQuestion(${idx})">
        ${idx + 1}
      </button>
    `;
  }).join("");
}

window.jumpToExamQuestion = function(idx) {
  examEngine.goToQuestion(idx);
  renderCurrentQuestion();
  renderQuestionPalette();
};

// =========================================================================
// 6. RESULTS & BILINGUAL EXPLANATIONS RENDERING
// =========================================================================
let currentResultsData = null;
let activeSolutionFilter = "all";
let activeLanguageFilter = "both";
let activeHistoryRecord = null;

function initLanguageSelector() {
  const savedLanguage = localStorage.getItem("appsc_amvi_question_language");
  if (["both", "en", "te"].includes(savedLanguage)) {
    activeLanguageFilter = savedLanguage;
  }

  document.querySelectorAll("[data-language-choice]").forEach(button => {
    button.addEventListener("click", () => {
      setActiveLanguage(button.getAttribute("data-language-choice"));
    });
  });
  document.querySelectorAll(".filter-btn[data-lang]").forEach(button => {
    button.addEventListener("click", () => {
      setActiveLanguage(button.getAttribute("data-lang"));
    });
  });
  syncLanguageControls();
}

function setActiveLanguage(language) {
  if (!["both", "en", "te"].includes(language)) return;
  activeLanguageFilter = language;
  localStorage.setItem("appsc_amvi_question_language", language);
  syncLanguageControls();
  if (examEngine.currentExamConfig) renderCurrentQuestion();
  renderFilteredSolutions();
  if (activeHistoryRecord) renderHistoryReview(activeHistoryRecord);
}

function syncLanguageControls() {
  document.querySelectorAll("[data-language-choice]").forEach(button => {
    const isActive = button.getAttribute("data-language-choice") === activeLanguageFilter;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
  document.querySelectorAll(".filter-btn[data-lang]").forEach(button => {
    button.classList.toggle("active", button.getAttribute("data-lang") === activeLanguageFilter);
  });
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderBilingualText(english, telugu, className) {
  const entries = [];
  if (activeLanguageFilter === "both" || activeLanguageFilter === "en") {
    entries.push(`<span class="language-line language-line-en" lang="en">${escapeHtml(english)}</span>`);
  }
  if (activeLanguageFilter === "both" || activeLanguageFilter === "te") {
    if (!telugu) throw new Error("Missing Telugu translation for bilingual question content.");
    entries.push(`<span class="language-line language-line-te" lang="te">${escapeHtml(telugu)}</span>`);
  }
  return `<span class="${className}">${entries.join("")}</span>`;
}

function displayResults(results) {
  currentResultsData = results;

  // Unhide the Results tab in header
  const resultsNavBtn = document.getElementById("nav-btn-results");
  if (resultsNavBtn) resultsNavBtn.style.display = "inline-flex";

  // Switch to Results tab
  switchTab("tab-results");

  // Populate Scorecard
  document.getElementById("results-exam-title").textContent = `Scorecard: ${results.examTitle}`;
  document.getElementById("res-net-score").textContent = results.netMarks;
  document.getElementById("res-max-marks").textContent = `out of ${results.maxMarks} Marks`;
  document.getElementById("res-correct-count").textContent = results.correctCount;
  document.getElementById("res-incorrect-count").textContent = results.incorrectCount;
  document.getElementById("res-unattempted-count").textContent = results.unattemptedCount;
  document.getElementById("res-accuracy-pct").textContent = `${results.accuracy}%`;
  document.getElementById("res-time-taken").textContent = results.timeTaken;
  document.getElementById("res-correct-label").textContent = `Correct (+${results.marksPerQuestion.toFixed(2)})`;
  document.getElementById("res-incorrect-label").textContent = `Incorrect (-${results.negativeMark.toFixed(2)})`;
  document.getElementById("res-penalty-text").textContent = 
    `Gross Marks: +${results.grossPositiveScore.toFixed(2)} | Negative Penalty (-${results.negativeMark.toFixed(2)} per wrong answer): -${results.penaltyDeduction} marks`;

  const historySaveStatus = document.getElementById("exam-history-save-status");
  if (historySaveStatus) {
    historySaveStatus.textContent = results.historySaved
      ? "This attempt has been saved in Exam History on this browser."
      : "This attempt could not be saved to browser history. Check browser storage and try again.";
    historySaveStatus.classList.toggle("error", !results.historySaved);
  }

  renderExamHistory();
  renderFilteredSolutions();
}

function initResultsFilter() {
  document.querySelectorAll(".filter-btn[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn[data-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeSolutionFilter = btn.getAttribute("data-filter");
      renderFilteredSolutions();
    });
  });

}

function renderFilteredSolutions() {
  if (!currentResultsData) return;

  const container = document.getElementById("results-questions-list");
  if (!container) return;

  const filtered = currentResultsData.detailedEvaluation.filter(item => {
    if (activeSolutionFilter === "correct") return item.isCorrect;
    if (activeSolutionFilter === "incorrect") return item.isIncorrect;
    if (activeSolutionFilter === "unattempted") return !item.isAttempted;
    return true; // 'all'
  });

  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align:center; padding:40px; color:var(--text-secondary); background:#fff; border-radius:var(--radius-md);">
        No questions match the selected filter.
      </div>
    `;
    return;
  }

  container.innerHTML = filtered.map((item, idx) => renderSolutionCard(item, idx, currentResultsData)).join("");
}

function renderSolutionCard(item, idx, results, questionNumber) {
  const q = item.question;
  let cardStatusClass = "unattempted";
  let statusBadgeText = "⚪ Not Attempted";

  if (item.isCorrect) {
    cardStatusClass = "correct";
    statusBadgeText = `✅ Correct (+${results.marksPerQuestion.toFixed(2)})`;
  } else if (item.isIncorrect) {
    cardStatusClass = "incorrect";
    statusBadgeText = `❌ Incorrect (-${results.negativeMark.toFixed(2)})`;
  }

  const showEnglish = activeLanguageFilter === "both" || activeLanguageFilter === "en";
  const showTelugu = activeLanguageFilter === "both" || activeLanguageFilter === "te";

  return `
    <div class="review-card ${cardStatusClass}">
      <div class="review-card-header">
        <div>
          <strong style="color:var(--primary-dark); font-size:1.05rem;">Q${questionNumber || idx + 1} [${escapeHtml(q.topic || q.category || "Practice")}]</strong>
        </div>
        <span class="q-status-badge ${cardStatusClass}">${statusBadgeText}</span>
      </div>

      <div style="font-size:1.02rem; font-weight:500; color:#1e293b; margin-bottom:14px; line-height:1.6;">
        ${renderBilingualText(q.question, q.questionTe, "question-language-content")}
      </div>
      ${renderModelPatternNote(q)}

      <!-- Options with Answer highlights -->
      <div style="display:flex; flex-direction:column; gap:8px; margin-bottom:14px;">
        ${q.options.map((opt, oIdx) => {
          const isCorrectAnswer = oIdx === q.correctAnswer;
          const isUserSelection = oIdx === item.selectedOption;
          let optStyle = "background:#f8fafc; border:1px solid #e2e8f0; color:#334155;";

          if (isCorrectAnswer) {
            optStyle = "background:#dcfce7; border:1.5px solid #16a34a; font-weight:600; color:#14532d;";
          } else if (isUserSelection && !isCorrectAnswer) {
            optStyle = "background:#fee2e2; border:1.5px solid #dc2626; color:#7f1d1d;";
          }

          return `
            <div style="padding:10px 14px; border-radius:var(--radius-sm); font-size:0.92rem; display:flex; justify-content:space-between; align-items:center; ${optStyle}">
              <span><strong>${String.fromCharCode(65 + oIdx)}.</strong> ${renderBilingualText(opt, q.optionsTe && q.optionsTe[oIdx], "option-language-content")}</span>
              <span>
                ${isCorrectAnswer ? '✔️ <span style="font-size:0.75rem; text-transform:uppercase;">(Correct Answer)</span>' : ''}
                ${isUserSelection && !isCorrectAnswer ? '❌ <span style="font-size:0.75rem; text-transform:uppercase;">(Your Answer)</span>' : ''}
                ${isUserSelection && isCorrectAnswer ? ' ⭐ <span style="font-size:0.75rem; text-transform:uppercase;">(Your Choice)</span>' : ''}
              </span>
            </div>
          `;
        }).join("")}
      </div>

      <!-- Bilingual Explanations -->
      <div class="explanation-box">
        ${showEnglish ? `
          <div>
            <div class="explanation-title">
              📘 English Explanation:
            </div>
            <div class="explanation-text-en">
              ${escapeHtml(q.explanationEn || "")}
            </div>
          </div>
        ` : ''}

        ${showTelugu ? `
          <div class="${showEnglish ? 'explanation-box-te' : ''}">
            <div class="explanation-title-te">
              📙 తెలుగు వివరణ (Telugu Explanation):
            </div>
            <div class="explanation-text-te">
              ${escapeHtml(q.explanationTe || "")}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
}

function initExamHistory() {
  const historyList = document.getElementById("exam-history-list");
  if (!historyList) return;

  historyList.addEventListener("click", event => {
    const button = event.target.closest("[data-history-index]");
    if (!button) return;

    const history = examEngine.getHistory();
    const index = Number(button.getAttribute("data-history-index"));
    if (!Number.isInteger(index) || index < 0 || index >= history.length) {
      console.error("Could not open the selected exam history entry.");
      renderExamHistory();
      return;
    }

    renderHistoryReview(history[index]);
  });

  renderExamHistory();
}

function getExamHistoryDateInfo(value) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return { key: "unknown", label: "Date unavailable", time: "" };
  }

  const key = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0")
  ].join("-");

  return {
    key,
    label: date.toLocaleDateString(undefined, {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric"
    }),
    time: date.toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" })
  };
}

function formatHistoryNumber(value, fractionDigits = 1) {
  const number = Number(value);
  return Number.isFinite(number) ? number.toFixed(fractionDigits) : "—";
}

function renderExamHistory() {
  const historyList = document.getElementById("exam-history-list");
  if (!historyList) return;

  const history = examEngine.getHistory();
  if (history.length === 0) {
    historyList.innerHTML = `
      <div class="card history-empty-state">
        <h3 class="card-title">No saved exams yet</h3>
        <p>Completed tests will appear here, grouped by date, with missed questions ready for review.</p>
      </div>
    `;
    const review = document.getElementById("exam-history-review");
    if (review) {
      review.innerHTML = `
        <div class="card history-empty-state">
          <p>Submit a practice exam to start your dated review history.</p>
        </div>
      `;
    }
    activeHistoryRecord = null;
    return;
  }

  const groups = new Map();
  history.forEach((record, index) => {
    const dateInfo = getExamHistoryDateInfo(record.date);
    if (!groups.has(dateInfo.key)) {
      groups.set(dateInfo.key, { label: dateInfo.label, attempts: [] });
    }
    groups.get(dateInfo.key).attempts.push({ record, index, time: dateInfo.time });
  });

  historyList.innerHTML = Array.from(groups.values()).map(group => `
    <section class="card history-date-group">
      <h3 class="card-title">📅 ${escapeHtml(group.label)}</h3>
      <div class="history-attempt-list">
        ${group.attempts.map(({ record, index, time }) => {
          const reviewLabel = Array.isArray(record.incorrectQuestions)
            ? (record.incorrectQuestions.length === 0
              ? "No missed questions"
              : `Review ${record.incorrectQuestions.length} missed question${record.incorrectQuestions.length === 1 ? "" : "s"}`)
            : "Question review unavailable for this older attempt";
          return `
            <button type="button" class="history-attempt" data-history-index="${index}">
              <span class="history-attempt-main">
                <strong>${escapeHtml(record.examTitle || "Practice exam")}</strong>
                <span>${escapeHtml(time)}</span>
              </span>
              <span class="history-attempt-stats">
                <span>Score ${formatHistoryNumber(record.netMarks, 2)} / ${formatHistoryNumber(record.maxMarks, 2)}</span>
                <span>${escapeHtml(record.correctCount)} correct · ${escapeHtml(record.incorrectCount)} wrong</span>
                <span class="history-review-count">${escapeHtml(reviewLabel)}</span>
              </span>
            </button>
          `;
        }).join("")}
      </div>
    </section>
  `).join("");
}

function renderHistoryReview(record) {
  const review = document.getElementById("exam-history-review");
  if (!review) return;

  activeHistoryRecord = record;
  const dateInfo = getExamHistoryDateInfo(record.date);
  const incorrectQuestions = Array.isArray(record.incorrectQuestions) ? record.incorrectQuestions : null;
  let reviewContent = "";

  if (!incorrectQuestions) {
    reviewContent = `
      <div class="history-legacy-note">
        This attempt was saved before question-level history was available, so its missed answers cannot be reopened.
      </div>
    `;
  } else if (incorrectQuestions.length === 0) {
    reviewContent = `
      <div class="history-success-note">
        No missed questions in this attempt. Great work!
      </div>
    `;
  } else {
    const validQuestions = incorrectQuestions.filter(item =>
      item && item.question && Array.isArray(item.question.options)
      && Number.isInteger(item.question.correctAnswer)
      && Number.isInteger(item.selectedOption)
    );
    if (validQuestions.length !== incorrectQuestions.length) {
      console.warn("Some saved exam review questions were malformed and could not be displayed.");
    }
    reviewContent = validQuestions.length > 0
      ? validQuestions.map((item, index) => renderSolutionCard({
        question: item.question,
        selectedOption: item.selectedOption,
        isAttempted: true,
        isCorrect: false,
        isIncorrect: true
      }, index, record, item.questionNumber)).join("")
      : `<div class="history-legacy-note">Question review data is incomplete for this attempt.</div>`;
  }

  review.innerHTML = `
    <div class="card history-review-summary">
      <h3 class="card-title">Review: ${escapeHtml(record.examTitle || "Practice exam")}</h3>
      <p>${escapeHtml(dateInfo.label)}${dateInfo.time ? ` · ${escapeHtml(dateInfo.time)}` : ""}</p>
      <p>Score: ${formatHistoryNumber(record.netMarks, 2)} / ${formatHistoryNumber(record.maxMarks, 2)} ·
        ${escapeHtml(record.correctCount)} correct · ${escapeHtml(record.incorrectCount)} wrong</p>
      ${incorrectQuestions && incorrectQuestions.length > 0
        ? `<p class="history-correct-answer-note">Correct answers are highlighted in green; your wrong choice is highlighted in red.</p>`
        : ""}
    </div>
    ${reviewContent}
  `;
}
