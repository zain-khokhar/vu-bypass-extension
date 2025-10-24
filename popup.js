/*
//  * Copyright © 2025 Waseem Akram. All rights reserved.
//  * 
//  * This code is the property of Waseem Akram and is protected under international copyright law.
//  * Unauthorized copying, modification, distribution, or use of this code, in whole or in part, is strictly prohibited.
//  * Violators will be prosecuted to the fullest extent of the law.
//  * 
//  * For licensing inquiries, please contact: support@wasii.dev.
//  */

const fetchActiveTab = async () =>
  chrome.tabs
    .query({ active: true, currentWindow: true })
    .then((tabs) => tabs[0]);

const displayTemporaryMessage = (element, message, duration = 2000) => {
  if (!element._originalText) element._originalText = element.textContent;
  element.textContent = message;
  element.disabled = true;

  clearTimeout(element._timeout);
  element._timeout = setTimeout(() => {
    element.textContent = element._originalText;
    element.disabled = false;
  }, duration);
};

function showMessage(element, message) {
  element._originalText = element._originalText || element.textContent;
  element.textContent = message;
  element.setAttribute("disabled", "true");
  clearTimeout(element._timeout);
  element._timeout = setTimeout(() => {
    element.textContent = element._originalText;
    element.removeAttribute("disabled");
  }, 2000);
}

const updateVersionInfo = () => {
  const versionElement = document.getElementById("version-string");
  versionElement.textContent = chrome.runtime.getManifest().version;
};

// Core logic
const handleBypassVideo = async (button) => {
  const activeTab = await fetchActiveTab();

  if (
    !activeTab.url.includes("vulms.vu.edu.pk") ||
    !activeTab.url.includes("LessonViewer.aspx")
  ) {
    return displayTemporaryMessage(button, "Only works on Lesson page.");
  }

  displayTemporaryMessage(button, "In Progress");

  chrome.scripting
    .executeScript({
      target: { tabId: activeTab.id },
      world: "MAIN",
      func: () => {
        return new Promise((resolve) => {
          const activeTabId = $("#hfActiveTab").val().replace("tabHeader", "");
          const nextTab = document.querySelector(
            `li[data-contentid="tab${activeTabId}"]`
          )?.nextElementSibling;
          const nextTabId =
            nextTab?.dataset?.contentid?.replace?.("tab", "") || "-1";
          const isVideo = $("#hfIsVideo" + activeTabId)?.val();

          if (!isVideo || isVideo === "0") return resolve("Not a video tab");

          const randomDuration = (min, max) =>
            Math.floor(Math.random() * (max - min + 1) + min);

          const studentId = $("#hfStudentID").val();
          const courseCode = $("#hfCourseCode").val();
          const enrollmentSemester = $("#hfEnrollmentSemester").val();
          const lessonTitle = document
            .getElementById("MainContent_lblLessonTitle")
            .title.split(":")[0]
            .replace("Lesson", "")
            .trim();
          const duration =
            $("#hfIsAvailableOnYoutube" + activeTabId).val() === "True"
              ? CurrentPlayer.getDuration()
              : CurrentLVPlayer.duration;

          const watchedDuration = randomDuration(duration / 3, duration / 2);

          PageMethods.SaveStudentVideoLog(
            studentId,
            courseCode,
            enrollmentSemester,
            lessonTitle,
            $("#hfContentID" + activeTabId).val(),
            watchedDuration,
            duration,
            $("#hfVideoID" + activeTabId).val(),
            isVideo,
            window.location.href,
            (result) => {
              UpdateTabStatus(result, activeTabId, nextTabId);
              resolve("Bypassed");
            }
          );
        });
      },
    })
    .then((results) => {
      const message = results[0]?.result || "Error occurred";
      displayTemporaryMessage(button, message);
    });
};

// Event Listeners
document.addEventListener("DOMContentLoaded", () => {
  updateVersionInfo();

  document.getElementById("bypass-video").addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (button) handleBypassVideo(button);
  });
});

document.getElementById("exam-preparation").addEventListener("click", () => {
  window.open("https://wasii.dev/vu-study-material", "_blank");
});

document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("chat-gpt");

  if (!button) return;

  button.addEventListener("click", async function () {
    try {
      const { isSidebarOpen, sidebarWindowId } = await chrome.storage.local.get(
        ["isSidebarOpen", "sidebarWindowId"]
      );

      const sidebarState = isSidebarOpen || false;
      const windowId = sidebarWindowId || null;

      if (sidebarState) {
        const windows = await chrome.windows.getAll();
        const sidebarWindow = windows.find((win) => win.id === windowId);

        if (sidebarWindow) {
          button.textContent = "Already Running";
          setTimeout(() => {
            button.textContent = "Open Chat-GPT";
          }, 2000);
          return;
        } else {
          await chrome.storage.local.set({
            isSidebarOpen: false,
            sidebarWindowId: null,
          });
        }
      }

      button.textContent = "Opening AI...";

      const window = await chrome.windows.create({
        url: "https://chat.openai.com",
        type: "popup",
        width: 400,
        height: screen.availHeight,
        left: screen.availWidth - 400,
        top: 0,
      });

      await chrome.storage.local.set({
        isSidebarOpen: true,
        sidebarWindowId: window.id,
      });

      chrome.windows.onRemoved.addListener(async (removedWindowId) => {
        if (removedWindowId === window.id) {
          await chrome.storage.local.set({
            isSidebarOpen: false,
            sidebarWindowId: null,
          });
        }
      });

      button.textContent = "Open Chat-GPT";
    } catch (error) {
      button.textContent = "Error! Try Again";
    }
  });
});

document
  .getElementById("skip-assessment-quiz")
  .addEventListener("click", async function () {
    const tab = await fetchActiveTab();
    const button = this;

    displayTemporaryMessage(button, "Bypassing quiz...");
    const bypassResult = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: function () {
        const hiddenInputs = document.querySelectorAll('input[type="hidden"]');
        const activeTabElement = document.getElementById("hfActiveTab");

        if (!activeTabElement) {
          console.error("Element with ID 'hfActiveTab' not found.");
          return null;
        }

        const numericPart = activeTabElement.value.match(/\d+/)[0];
        const hfIsVideo = "hfIsVideo" + numericPart;
        let quizCompleted = null;

        hiddenInputs.forEach((input) => {
          if (input.id === hfIsVideo) {
            input.value = "1";
            console.log("Input updated:", input);
          }
          if (input.value === "Completed") {
            console.log("Quiz completed");
            quizCompleted = input.value;
          }
        });

        return quizCompleted;
      },
    });

    if (
      bypassResult &&
      bypassResult[0] &&
      bypassResult[0].result === "Completed"
    ) {
      displayTemporaryMessage(button, "Quiz bypassed!");
      displayTemporaryMessage(button, "Moving to the next lecture...");
      const nextLectureResult = await chrome.scripting.executeScript({
        target: { tabId: tab.id },
        func: function () {
          const url = window.location.href;
          if (url.includes("LessonViewer")) {
            const nextButton = document.getElementById("lbtnNextLesson");
            if (nextButton) {
              const clickEvent = new MouseEvent("click", {
                bubbles: false,
                cancelable: true,
                isTrusted: true,
              });
              nextButton.dispatchEvent(clickEvent);
              return "Moving to the next lecture...";
            } else {
              return "Next lecture button not found!";
            }
          } else {
            return "Not on the Lesson Viewer page.";
          }
        },
      });

      if (nextLectureResult && nextLectureResult[0]) {
        displayTemporaryMessage(button, nextLectureResult[0].result);
      }
    } else {
      displayTemporaryMessage(button, "Failed to bypass quiz.");
    }
  });

async function getActiveTab() {
  const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
  return tabs[0];
}

document
  .getElementById("allow-events")
  .addEventListener("click", async (event) => {
    let button = event.currentTarget || event.target;
    showMessage(
      (button = button.matches("button") ? button : button.closest("button")),
      "In Progress"
    );
    chrome.scripting
      .executeScript({
        target: { tabId: (await getActiveTab()).id, allFrames: true },
        world: "MAIN",
        func: () => {
          if (
            typeof window.Node?.prototype?._getEventListeners !== "function"
          ) {
            return "Not supported";
          }
          const elements = Array.from(document.querySelectorAll("*"));
          elements.push(document);
          elements.push(window);
          const eventTypes = [
            "copy",
            "paste",
            "cut",
            "contextmenu",
            "keyup",
            "keypress",
            "keydown",
            "auxclick",
          ];
          const controllers = [];
          for (const element of elements) {
            if (typeof element._getEventListeners === "function") {
              const listeners = element._getEventListeners();
              for (const eventType in listeners) {
                if (eventTypes.includes(eventType)) {
                  const eventListeners = listeners[eventType];
                  for (const listener of eventListeners) {
                    controllers.push(listener.controller);
                  }
                }
              }
            }
          }
          controllers.forEach((controller) => controller.abort());
        },
      })
      .then((results) => {
        const allSupported = results.every(
          (result) => typeof result.result === "string"
        );
        showMessage(
          button,
          allSupported
            ? "You can now copy, paste."
            : "Done! You can now copy, paste."
        );
      });
  });

getActiveTab().then((tab) => {
  if (
    typeof tab.url === "string" &&
    tab.url.includes("vulms.vu.edu.pk") &&
    tab.url.includes("GDB/StudentMessage.aspx")
  ) {
    document.getElementById("gdb-copy-paste").classList.remove("hidden");
  }
});
