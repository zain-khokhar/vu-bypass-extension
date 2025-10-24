/*
 * Copyright © 2025 Waseem Akram. All rights reserved.
 * 
 * This code is the property of Waseem Akram and is protected under international copyright law.
 * Unauthorized copying, modification, distribution, or use of this code, in whole or in part, is strictly prohibited.
 * Violators will be prosecuted to the fullest extent of the law.
 * 
 * For licensing inquiries, please contact: support@wasii.dev.
 */

(function() {
  'use strict';

  // Check if UI is already injected
  if (document.getElementById('firewall-bypass-container')) {
    return;
  }

  // Utility function to show temporary messages
  function showButtonMessage(button, message, duration = 2000) {
    const originalText = button.textContent;
    button.textContent = message;
    button.disabled = true;
    
    setTimeout(() => {
      button.textContent = originalText;
      button.disabled = false;
    }, duration);
  }

  // Check current page type
  function getPageType() {
    const url = window.location.href;
    const pathname = window.location.pathname;
    
    if (url.includes('LessonViewer.aspx')) return 'lesson';
    if (pathname.includes('FormativeAssessment/FAQuizQuestions.aspx') || 
        pathname.includes('Quiz/QuizQuestion.aspx')) return 'quiz';
    if (url.includes('GDB/StudentMessage.aspx')) return 'gdb';
    return 'general';
  }

  // Create a button element
  function createButton(text, emoji, onClick, color = '#3b82f6') {
    const button = document.createElement('button');
    button.innerHTML = `<span style="font-size: 14px; margin-right: 4px;">${emoji}</span>${text}`;
    
    Object.assign(button.style, {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '6px 13px',
      margin: '0',
      background: `linear-gradient(135deg, ${color}f0, ${color}cc)`,
      color: 'white',
      border: 'none',
      borderRadius: '14px',
      cursor: 'pointer',
      fontSize: '11px',
      fontWeight: '600',
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      boxShadow: `0 2px 6px ${color}40, 0 1px 2px rgba(0, 0, 0, 0.1)`,
      transition: 'all 0.25s cubic-bezier(0.4, 0, 0.2, 1)',
      whiteSpace: 'nowrap',
      minHeight: '34px',
      letterSpacing: '0.01em',
      backdropFilter: 'blur(10px)'
    });
    
    button.addEventListener('mouseenter', () => {
      button.style.transform = 'translateY(-2px) scale(1.02)';
      button.style.boxShadow = `0 4px 12px ${color}50, 0 2px 4px rgba(0, 0, 0, 0.15)`;
      button.style.background = `linear-gradient(135deg, ${color}, ${color}e0)`;
    });
    
    button.addEventListener('mouseleave', () => {
      button.style.transform = 'translateY(0) scale(1)';
      button.style.boxShadow = `0 2px 6px ${color}40, 0 1px 2px rgba(0, 0, 0, 0.1)`;
      button.style.background = `linear-gradient(135deg, ${color}f0, ${color}cc)`;
    });
    
    button.addEventListener('mousedown', () => {
      button.style.transform = 'translateY(0) scale(0.98)';
    });
    
    button.addEventListener('mouseup', () => {
      button.style.transform = 'translateY(-2px) scale(1.02)';
    });
    
    button.addEventListener('click', onClick);
    
    return button;
  }

  // Create the button container
  function createButtonContainer() {
    const container = document.createElement('div');
    container.id = 'firewall-bypass-container';
    
    Object.assign(container.style, {
      position: 'fixed',
      bottom: '15px',
      left: '50%',
      transform: 'translateX(-50%)',
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderRadius: '18px',
      border: '1px solid rgba(59, 130, 246, 0.2)',
      padding: '10px 16px',
      boxShadow: '0 8px 32px rgba(59, 130, 246, 0.2), 0 2px 8px rgba(0, 0, 0, 0.1)',
      backdropFilter: 'blur(20px) saturate(180%)',
      WebkitBackdropFilter: 'blur(20px) saturate(180%)',
      zIndex: '999999',
      fontFamily: "'Inter', 'Segoe UI', system-ui, sans-serif",
      maxWidth: '90vw',
      transition: 'all 0.3s ease'
    });
    
    // Add hover effect to container
    container.addEventListener('mouseenter', () => {
      container.style.boxShadow = '0 12px 40px rgba(59, 130, 246, 0.25), 0 4px 12px rgba(0, 0, 0, 0.12)';
      container.style.transform = 'translateX(-50%) translateY(-2px)';
    });
    
    container.addEventListener('mouseleave', () => {
      container.style.boxShadow = '0 8px 32px rgba(59, 130, 246, 0.2), 0 2px 8px rgba(0, 0, 0, 0.1)';
      container.style.transform = 'translateX(-50%) translateY(0)';
    });
    
    return container;
  }

  // Handler for bypassing video (matching popup.js exactly)
  function handleBypassVideo(event) {
    const button = event.target.closest('button');
    showButtonMessage(button, '⏳ In Progress...');
    
    const activeTabId = document.getElementById('hfActiveTab')?.value?.replace('tabHeader', '');
    const nextTab = document.querySelector(`li[data-contentid="tab${activeTabId}"]`)?.nextElementSibling;
    const nextTabId = nextTab?.dataset?.contentid?.replace('tab', '') || '-1';
    const isVideo = document.getElementById('hfIsVideo' + activeTabId)?.value;

    if (!isVideo || isVideo === '0') {
      showButtonMessage(button, '❌ Not a video', 3000);
      return;
    }

    const randomDuration = (min, max) => Math.floor(Math.random() * (max - min + 1) + min);

    const studentId = document.getElementById('hfStudentID')?.value;
    const courseCode = document.getElementById('hfCourseCode')?.value;
    const enrollmentSemester = document.getElementById('hfEnrollmentSemester')?.value;
    const lessonTitle = document.getElementById('MainContent_lblLessonTitle')?.title
      ?.split(':')[0]?.replace('Lesson', '')?.trim();
    
    let duration;
    if (document.getElementById('hfIsAvailableOnYoutube' + activeTabId)?.value === 'True') {
      duration = window.CurrentPlayer?.getDuration();
    } else {
      duration = window.CurrentLVPlayer?.duration;
    }

    const watchedDuration = randomDuration(duration / 3, duration / 2);

    if (typeof PageMethods !== 'undefined' && PageMethods.SaveStudentVideoLog) {
      PageMethods.SaveStudentVideoLog(
        studentId,
        courseCode,
        enrollmentSemester,
        lessonTitle,
        document.getElementById('hfContentID' + activeTabId)?.value,
        watchedDuration,
        duration,
        document.getElementById('hfVideoID' + activeTabId)?.value,
        isVideo,
        window.location.href,
        (result) => {
          // Call VU's own UpdateTabStatus function
          if (typeof UpdateTabStatus === 'function') {
            UpdateTabStatus(result, activeTabId, nextTabId);
          }
          showButtonMessage(button, '✅ Completed!', 2000);
        }
      );
    } else {
      showButtonMessage(button, '❌ Error', 3000);
    }
  }

  // Handler for allowing events (copy/paste)
  function handleAllowEvents(event) {
    const button = event.target.closest('button');
    showButtonMessage(button, '⏳ Enabling...');
    
    if (typeof window.Node?.prototype?._getEventListeners !== 'function') {
      showButtonMessage(button, '✅ Enabled!', 2000);
      return;
    }
    
    const elements = Array.from(document.querySelectorAll('*'));
    elements.push(document);
    elements.push(window);
    
    const eventTypes = ['copy', 'paste', 'cut', 'contextmenu', 'keyup', 'keypress', 'keydown', 'auxclick'];
    const controllers = [];
    
    for (const element of elements) {
      for (const eventType of eventTypes) {
        const listeners = element._getEventListeners?.(eventType);
        if (!listeners) continue;
        
        for (const listener of listeners) {
          const controller = new AbortController();
          controllers.push(controller);
          element.addEventListener(eventType, (e) => e.stopImmediatePropagation(), {
            signal: controller.signal,
            capture: true
          });
        }
      }
    }
    
    controllers.forEach(controller => controller.abort());
    showButtonMessage(button, '✅ Copy/Paste ON!', 2000);
  }

  // Handler for skipping quiz (formative assessment)
  function handleSkipQuiz(event) {
    const button = event.target.closest('button');
    showButtonMessage(button, '⏳ Skipping...');
    
    const hiddenInputs = document.querySelectorAll('input[type="hidden"]');
    const activeTabElement = document.getElementById('hfActiveTab');
    
    if (!activeTabElement) {
      showButtonMessage(button, '❌ Not on quiz', 3000);
      return;
    }
    
    const numericPart = activeTabElement.value.match(/\d+/)[0];
    const hfIsVideo = 'hfIsVideo' + numericPart;
    let quizCompleted = null;
    
    hiddenInputs.forEach((input) => {
      if (input.id === hfIsVideo && input.value === '2') {
        input.value = '0';
        quizCompleted = 'Completed';
      }
    });
    
    if (quizCompleted === 'Completed') {
      showButtonMessage(button, '✅ Skipped!', 2000);
      
      setTimeout(() => {
        const activeTab = document.getElementById('hfActiveTab')?.value;
        const tabHeaderId = activeTab?.replace('tabHeader', 'tab');
        const currentLi = document.querySelector(`li[data-contentid="${tabHeaderId}"]`);
        const nextLi = currentLi?.nextElementSibling;
        
        if (nextLi) {
          nextLi.click();
        }
      }, 2000);
    } else {
      showButtonMessage(button, '❌ Failed', 3000);
    }
  }

  // Handler for skipping assessment quiz (graded quiz)
  function handleSkipAssessmentQuiz(event) {
    const button = event.target.closest('button');
    showButtonMessage(button, '⏳ Bypassing...');
    
    const hiddenInputs = document.querySelectorAll('input[type="hidden"]');
    const activeTabElement = document.getElementById('hfActiveTab');
    
    if (!activeTabElement) {
      showButtonMessage(button, '❌ Not found', 3000);
      return;
    }
    
    const numericPart = activeTabElement.value.match(/\d+/)[0];
    const hfIsVideo = 'hfIsVideo' + numericPart;
    let quizCompleted = null;
    
    hiddenInputs.forEach((input) => {
      if (input.id === hfIsVideo) {
        input.value = '1';
      }
      if (input.value === 'Completed') {
        quizCompleted = input.value;
      }
    });
    
    if (quizCompleted === 'Completed') {
      showButtonMessage(button, '✅ Quiz bypassed!', 2000);
      
      setTimeout(() => {
        const url = window.location.href;
        if (url.includes('LessonViewer')) {
          const nextButton = document.getElementById('lbtnNextLesson');
          if (nextButton) {
            nextButton.click();
            showButtonMessage(button, '⏭️ Moving next...', 2000);
          }
        }
      }, 2000);
    } else {
      showButtonMessage(button, '❌ Failed', 3000);
    }
  }

  // Populate buttons based on page type
  function populateButtons(container) {
    const pageType = getPageType();
    
    // Lesson page - Video bypass and skip assessment quiz
    if (pageType === 'lesson') {
      const videoBtn = createButton('Mark as Completed', '✅', handleBypassVideo, '#10b981');
      container.appendChild(videoBtn);
      
      const skipAssessmentBtn = createButton('Skip Assessment Quiz', '🎯', handleSkipAssessmentQuiz, '#ef4444');
      container.appendChild(skipAssessmentBtn);
    }
    
    // Quiz page - Copy/paste and skip
    if (pageType === 'quiz') {
      const copyBtn = createButton('Enable Copy/Paste', '📋', handleAllowEvents, '#3b82f6');
      container.appendChild(copyBtn);
      
      const skipBtn = createButton('Skip Quiz', '⏭️', handleSkipQuiz, '#f59e0b');
      container.appendChild(skipBtn);
    }
    
    // GDB page - Copy/paste
    if (pageType === 'gdb') {
      const gdbBtn = createButton('Enable Copy/Paste', '📝', handleAllowEvents, '#3b82f6');
      container.appendChild(gdbBtn);
    }
    
    // Always available buttons
    const chatBtn = createButton('Open ChatGPT', '🤖', () => {
      window.open('https://chat.openai.com/?utm_source=hackerwasii_blog&utm_medium=referral&utm_campaign=extension', 'ChatGPT', 
        `width=400,height=${screen.availHeight},left=${screen.availWidth - 400},top=0`);
    }, '#8b5cf6');
    container.appendChild(chatBtn);
    
    const examBtn = createButton('Exam Resources', '📚', () => {
      window.open('https://wasii.dev/vu-study-material?utm_source=browser_extension&utm_medium=referral&utm_campaign=vu_study_access', '_blank');
    }, '#06b6d4');
    container.appendChild(examBtn);

    const supportBtn = createButton('Need Help?', '💬', () => {
      window.open('https://wasii.dev/s/whatsapp', '_blank');
    }, '#f43f5e');
    container.appendChild(supportBtn);
  }

  // Initialize the UI
  function init() {
    const container = createButtonContainer();
    populateButtons(container);
    document.body.appendChild(container);
    
    // console.log('🔥 Firewall Bypass buttons injected!');
  }

  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
