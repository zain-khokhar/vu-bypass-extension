// <!-- /*
//  * Copyright © 2025 Waseem Akram. All rights reserved.
//  * 
//  * This code is the property of Waseem Akram and is protected under international copyright law.
//  * Unauthorized copying, modification, distribution, or use of this code, in whole or in part, is strictly prohibited.
//  * Violators will be prosecuted to the fullest extent of the law.
//  * 
//  * For licensing inquiries, please contact: support@wasii.dev.
//  */ -->
!function() {
    let isParent = false;

    function isNull(value) {
        return value == null;
    }

    function sendMessage(event, data) {
        return chrome.runtime.sendMessage({ ev: event, data: data });
    }

    const quizHelper = {
        getQuestionWrapper: () => document.querySelector("textarea[id^='txtQuestion'], div > table > tbody > tr > td > table > tbody > tr > td > div:first-child, div > table p"),
        isMathQuiz: () => quizHelper.hasMathJax(quizHelper.getQuestionWrapper()),
        parseMathJax(element) {
            element = element.cloneNode(true);
            Array.from(element.querySelectorAll("script")).forEach(script => {
                const span = document.createElement("span");
                span.textContent = quizHelper.reconstructLatex(script.textContent);
                script.replaceWith(span);
            });
            Array.from(element.querySelectorAll(".MathJax_Display, .MathJax_Preview, .MathJax")).forEach(el => el.remove());
            return element.textContent;
        },
        isImage: () => document.querySelector("#QImage") instanceof Element || document.querySelector('img[src^="data:image/"]') instanceof Element,
        getImageSrc: () => document.querySelector('img[src^="data:image/"]')?.src,
        hasMathJax: element => element?.querySelector(".MathJax_Preview") instanceof Element,
        isLatexString: str => /\$(.*|\n)+\$/g.test(str) || /\\\((.*|\n)+\)/g.test(str) || /^\$\$(.*|\n)+?/gi.test(str) && /\$\$$/g.test(str) || /^\\\[(.*|\n)+?/gi.test(str) && /\\]$/g.test(str),
        getQuestionText() {
            let questionText;
            let textareas = Array.from(document.querySelectorAll("textarea[id^='txtQuestion']"));
            if (textareas.length) {
                textareas.filter(el => el.style.display !== "none" && el.style.opacity === "").forEach(el => {
                    if (el.value && el.value.trim()) {
                        questionText = el.value.trim();
                    }
                });
            } else {
                let wrapper = document.querySelector("div > table > tbody > tr > td > table > tbody > tr > td > div:first-child") || quizHelper.getQuestionWrapper();
                if (!wrapper) return questionText;
                const hasMathJax = quizHelper.hasMathJax(wrapper);
                textareas = Array.from(wrapper.querySelectorAll("textarea, p"));
                let children = Array.from(wrapper.children).filter(el => el.style.display !== "none" && el.style.opacity === "" && el.firstElementChild && el.innerText);
                children = children.map(el => {
                    if (el.children.length > 0) {
                        let child = Array.from(el.children).filter(child => child.style.display !== "none" && child.style.opacity === "" && child.innerText);
                        return child.length > 0 ? child[0].textContent.trim() : null;
                    }
                    return el.style.display !== "none" ? el.textContent.trim() : null;
                });
                if (textareas.length && !children.length) {
                    textareas.filter(el => el.style.display !== "none" && el.style.opacity === "").forEach(el => {
                        if (el.value && el.value.trim()) {
                            questionText = el.value.trim();
                        }
                    });
                }
                questionText = children.length > 0 ? children[0]?.trim() : questionText;
                if (hasMathJax) {
                    const mathJaxElement = wrapper.querySelector(".MathJax_Preview")?.parentElement;
                    questionText = mathJaxElement ? quizHelper.parseMathJax(mathJaxElement) : quizHelper.reconstructLatex(wrapper.querySelector("script")?.textContent) ?? questionText;
                }
            }
            return questionText;
        },
        reconstructLatex: str => typeof str !== "string" ? str : (str = str.trim(), quizHelper.isLatexString(str) ? str : `\\[${str}\\]`),
        getAnswersElement: () => Array.from(document.querySelectorAll("table table table td > div span[id^='lblExpression'], textarea[name^='lblAnswer']")),
        getAnswerText(element) {
            if (!element) return null;
            let text = "value" in element ? element.value.trim() : element.textContent.trim();
            const hasMathJax = element.querySelector(".MathJax_Preview") instanceof Element;
            if (hasMathJax) {
                const mathJaxElement = element.querySelector(".MathJax_Preview").parentElement;
                text = quizHelper.parseMathJax(mathJaxElement);
            }
            let image = null;
            const imgElement = element.querySelector('img[src^="data:image/"]');
            if (imgElement instanceof Element) {
                image = imgElement.src;
            }
            return { text: text?.trim(), latex: hasMathJax || quizHelper.isLatexString(text), image: image };
        },
        getAnswersText: () => quizHelper.getAnswersElement().map(quizHelper.getAnswerText).filter(answer => answer !== undefined && answer !== null),
        getAnswersInput: () => Array.from(document.querySelectorAll("table table table td > span input[id^='radioBtn']")),
        getRelatedAnswerText(input) {
            const row = input.closest("tr");
            return quizHelper.getAnswerText(row?.querySelector("span[id^='lblExpression'], textarea"));
        },
        getSubmitButton: () => document.querySelector("input#btnSave"),
        getCourseElement: () => document.querySelector("#lblCourseCode, #m_lblCourseCode"),
        getCourseText() {
            if (isParent) return window.parent.document.querySelector("#hfCourseCode").value?.toLowerCase().trim();
            const courseElement = quizHelper.getCourseElement();
            if (!courseElement) return null;
            const [courseCode] = courseElement.textContent.trim().split(" - ");
            return courseCode?.toLowerCase().trim();
        },
        filterCheckedInput: inputs => inputs.filter(input => input.checked),
        getTags() {
            if (!isParent) {
                const tags = ["semester"];
                const courseElement = document.querySelector("#lblCourseCode");
                if (courseElement instanceof HTMLElement) {
                    const courseText = courseElement.textContent.trim();
                    tags.push(`extra:${courseText}`);
                    const quizMatches = Array.from(courseText.toLowerCase().matchAll(/(?:quiz|quizzes|quizes|quizze)(?:\s|\.|-|_|\(|\[|\{){0,}?(?:no\.?|number|num){0,1}?(?:\s|\.|-|_|\(|\[|\{){0,}?(\d+)/g));
                    if (quizMatches?.length && quizMatches[0]?.length > 1 && quizMatches[0][1]) {
                        tags.push(`quiz ${Number(quizMatches[0][1])}`);
                    }
                }
                const startTimeElement = document.querySelector("#lblStartTime");
                if (startTimeElement instanceof HTMLElement) {
                    const startTimeText = startTimeElement.textContent.trim();
                    const date = startTimeText.split(",").at(-1).trim();
                    if (date?.length) tags.push(date);
                    tags.push(`extra:${startTimeText}`);
                }
                return tags;
            }
            return [document.querySelector("#lblQuizTitle")?.textContent.trim().toLowerCase()];
        },
        getLesson() {
            if (isParent) return window.parent.document.querySelector("#MainContent_lblLessonTitle")?.textContent.trim();
        },
        isDetailPage: () => !!isParent && document.querySelector("#divQuizDetail") instanceof Element
    };

    function handleCopyQuiz(event) {
        chrome.runtime.onMessage.addListener((message) => {
            if (message.ev === "copyQuiz") {
                navigator.clipboard.writeText(`${event.question}\n\n${event.answers.map(answer => answer.text).join("\n\n")}`);
            }
        });
    }

    function processQuiz() {
        const isMathQuiz = quizHelper.isMathQuiz();
        const questionText = quizHelper.getQuestionText();
        const imageSrc = quizHelper.isImage() ? quizHelper.getImageSrc() : null;
        const answersText = quizHelper.getAnswersText();
        const courseText = quizHelper.getCourseText();
        const tags = [...quizHelper.getTags()].filter(tag => !isNull(tag));
        const lessons = [quizHelper.getLesson()].filter(lesson => !isNull(lesson));
        const submitButton = quizHelper.getSubmitButton();

        if (questionText && courseText && answersText.length) {
            handleCopyQuiz({ question: questionText, answers: answersText, subject_id: courseText });
            sendMessage("storeQuiz", { latex: isMathQuiz, question: questionText, answers: answersText, subject_id: courseText, tags: tags, lessons: lessons, image: imageSrc });
            submitButton?.addEventListener("click", () => {
                const selectedAnswers = quizHelper.filterCheckedInput(quizHelper.getAnswersInput()).map(quizHelper.getRelatedAnswerText);
                if (selectedAnswers.length) {
                    sendMessage("storeAnswer", { question: questionText, subject_id: courseText, answer: selectedAnswers.at(0).text, question_image: imageSrc, image: selectedAnswers.at(0).image, canForward: !isParent });
                }
            }, { once: true });
        }
    }

    function initialize() {
        if (window.parent && window.parent !== window) {
            isParent = true;
            if (!window.location.pathname.includes("FAQuizQuestions.aspx")) return;
            if (quizHelper.isDetailPage()) {
                const courseText = quizHelper.getCourseText();
                const quizDetails = document.querySelectorAll("#divQuizDetail table tbody tr:not(:first-child)");
                sendMessage("evaluateQuiz", Array.from(quizDetails).map(row => {
                    const questionText = row.querySelector("td p").textContent.trim();
                    const imageSrc = row.querySelector("td img")?.src;
                    const isCorrect = row.querySelector("td i.text-success") instanceof Element;
                    return { question: questionText, image: imageSrc, subject_id: courseText, correct: isCorrect };
                }));
            } else {
                processQuiz();
            }
        } else {
            if (!window.location.pathname.includes("QuizQuestion.aspx")) return;
            processQuiz();
        }
    }

    if (document.readyState === "complete") {
        initialize();
    } else {
        window.addEventListener("load", initialize, { once: true });
    }
}();