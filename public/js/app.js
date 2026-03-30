/**
 * Fullstack Mastery Curriculum App - Client-side Logic
 * Handles: Timer, fatigue tracking, session management, flashcard reviews
 */

// Global state
let sessionStartTime = null;
let timerInterval = null;
let currentSessionId = window.sessionId || null;

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Initialize components based on current page
    if (document.querySelector('.fatigue-scale')) {
        initializeFatigueCheck();
    }
    
    if (document.getElementById('timer-btn')) {
        initializeTimer();
    }
    
    if (document.getElementById('session-form')) {
        initializeSessionForm();
    }
    
    if (document.querySelector('.flashcard-container')) {
        initializeFlashcards();
    }

    // Initialize Mermaid if used
    if (typeof mermaid !== 'undefined') {
        mermaid.initialize({ startOnLoad: true, theme: 'default' });
    }
    
    // Auto-save draft every 30 seconds
    setInterval(autoSaveDraft, 30000);
}

// ============================================
// FATIGUE CHECK & SESSION START
// ============================================

function initializeFatigueCheck() {
    const fatigueBtns = document.querySelectorAll('.fatigue-btn');
    const fatigueMessage = document.getElementById('fatigue-message');
    const startSessionBtn = document.getElementById('start-session-btn');
    const fatigueCheckSection = document.getElementById('fatigue-check');
    
    let selectedLevel = null;
    
    fatigueBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            selectedLevel = parseInt(btn.dataset.level);
            
            // Visual feedback
            fatigueBtns.forEach(b => {
                b.classList.remove('selected', 'low-energy', 'medium-energy', 'high-energy');
            });
            
            btn.classList.add('selected');
            
            // Color coding
            if (selectedLevel <= 3) {
                btn.classList.add('low-energy');
            } else if (selectedLevel <= 6) {
                btn.classList.add('medium-energy');
            } else {
                btn.classList.add('high-energy');
            }
            
            // Show recommendations
            showFatigueRecommendation(selectedLevel, fatigueMessage, startSessionBtn);
        });
    });
    
    // Start session button
    if (startSessionBtn) {
        startSessionBtn.addEventListener('click', async () => {
            if (!selectedLevel) return;
            
            await startSession(selectedLevel, fatigueCheckSection);
        });
    }
}

function showFatigueRecommendation(level, messageEl, buttonEl) {
    messageEl.classList.remove('hidden');
    buttonEl.classList.remove('hidden');
    
    const recommendations = {
        low: {
            text: `<strong>Energy level ${level}/10 - Low energy detected.</strong><br>
                   <em>Recommendation:</em> Switch to "Reading Mode" - review worked example only, no coding required.<br>
                   Or reschedule to tomorrow. Sleep > everything.`,
            color: 'var(--danger)',
            buttonText: 'Begin Reading Mode (Light)'
        },
        medium: {
            text: `<strong>Energy level ${level}/10 - Moderate energy.</strong><br>
                   <em>Recommendation:</em> Standard 90-minute session. Take breaks every 40 minutes.<br>
                   Stop early if quality drops.`,
            color: 'var(--warning)',
            buttonText: 'Begin Standard Session'
        },
        high: {
            text: `<strong>Energy level ${level}/10 - High energy!</strong><br>
                   <em>Recommendation:</em> Excellent conditions for deep work. Push through the hard parts today.<br>
                   Maximize this window.`,
            color: 'var(--success)',
            buttonText: 'Begin Deep Work Session'
        }
    };
    
    let rec;
    if (level <= 3) rec = recommendations.low;
    else if (level <= 6) rec = recommendations.medium;
    else rec = recommendations.high;
    
    messageEl.innerHTML = rec.text;
    messageEl.style.borderLeftColor = rec.color;
    buttonEl.textContent = rec.buttonText;
}

async function startSession(fatigueLevel, checkSection) {
    try {
        const response = await fetch('/session/start', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                day_id: window.dayId,
                fatigue_before: fatigueLevel
            })
        });
        
        const data = await response.json();
        
        if (data.error) {
            throw new Error(data.error);
        }
        
        currentSessionId = data.session_id;
        
        // Hide fatigue check, show completion form
        checkSection.classList.add('hidden');
        document.getElementById('completion-form').classList.remove('hidden');
        
        // Start timer
        startTimer();
        
        // Store in localStorage as backup
        localStorage.setItem('currentSession', JSON.stringify({
            sessionId: currentSessionId,
            dayId: window.dayId,
            startTime: new Date().toISOString()
        }));
        
    } catch (err) {
        console.error('Failed to start session:', err);
        alert('Failed to start session. Check console or refresh.');
    }
}

// ============================================
// TIMER FUNCTIONALITY
// ============================================

function initializeTimer() {
    const timerBtn = document.getElementById('timer-btn');
    if (timerBtn) {
        timerBtn.addEventListener('click', toggleTimer);
    }
}

function toggleTimer() {
    const btn = document.getElementById('timer-btn');
    
    if (timerInterval) {
        // Stop timer
        clearInterval(timerInterval);
        timerInterval = null;
        btn.textContent = 'Start Timer';
        btn.classList.remove('active');
    } else {
        // Start timer
        if (!sessionStartTime) {
            sessionStartTime = Date.now();
        }
        timerInterval = setInterval(updateTimerDisplay, 1000);
        btn.textContent = 'Pause Timer';
        btn.classList.add('active');
    }
}

function startTimer() {
    sessionStartTime = Date.now();
    timerInterval = setInterval(updateTimerDisplay, 1000);
    
    const btn = document.getElementById('timer-btn');
    if (btn) {
        btn.textContent = 'Pause Timer';
        btn.classList.add('active');
    }
}

function updateTimerDisplay() {
    const elapsed = Math.floor((Date.now() - sessionStartTime) / 1000);
    const hours = Math.floor(elapsed / 3600);
    const minutes = Math.floor((elapsed % 3600) / 60);
    const seconds = elapsed % 60;
    
    const display = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    // Update display if element exists
    const timerDisplay = document.getElementById('timer-display');
    if (timerDisplay) {
        timerDisplay.textContent = display;
    }
    
    // Auto-suggest break every 40 minutes
    if (elapsed > 0 && elapsed % 2400 === 0) { // 40 minutes = 2400 seconds
        showBreakNotification();
    }
}

function showBreakNotification() {
    if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('Break Time', {
            body: 'You\'ve been working for 40 minutes. Take a 5-minute break!',
            icon: '/favicon.ico'
        });
    } else {
        alert('⏰ Break time! Step away for 5 minutes.');
    }
}

function calculateDuration() {
    if (!sessionStartTime) return 0;
    return Math.floor((Date.now() - sessionStartTime) / 60000); // Minutes
}

// ============================================
// SESSION COMPLETION
// ============================================

function initializeSessionForm() {
    const form = document.getElementById('session-form');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(form);
        const data = {
            fatigue_after: parseInt(formData.get('fatigue_after')),
            duration_minutes: calculateDuration(),
            notes: formData.get('notes'),
            code_submitted: formData.get('code_submitted'),
            struggle_areas: formData.get('struggle_areas')
        };
        
        // Validation
        if (!data.fatigue_after || data.fatigue_after < 1 || data.fatigue_after > 10) {
            alert('Please rate your energy level (1-10)');
            return;
        }
        
        try {
            const response = await fetch(`/session/${currentSessionId}/complete`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            
            if (response.ok) {
                // Clear localStorage backup
                localStorage.removeItem('currentSession');
                localStorage.removeItem('draftNotes');
                
                // Redirect to dashboard
                window.location.href = '/';
            } else {
                const err = await response.json();
                throw new Error(err.error || 'Failed to complete session');
            }
        } catch (err) {
            console.error('Session completion error:', err);
            alert('Failed to save session: ' + err.message);
        }
    });
}

// ============================================
// FLASHCARD REVIEWS
// ============================================

function initializeFlashcards() {
    const cards = document.querySelectorAll('.flashcard');
    
    cards.forEach(card => {
        const showBtn = card.querySelector('.show-answer-btn');
        const answer = card.querySelector('.flashcard-answer');
        const ratingBtns = card.querySelectorAll('.rating-btn');
        
        // Show answer
        if (showBtn) {
            showBtn.addEventListener('click', () => {
                answer.classList.remove('hidden');
                showBtn.classList.add('hidden');
            });
        }
        
        // Rate card
        ratingBtns.forEach(btn => {
            btn.addEventListener('click', async (e) => {
                const cardId = card.dataset.cardId;
                const rating = btn.dataset.rating;
                
                await submitFlashcardReview(cardId, rating, card);
            });
        });
    });
}

async function submitFlashcardReview(cardId, rating, cardElement) {
    try {
        const response = await fetch(`/flashcard/${cardId}/review`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ rating: parseInt(rating) })
        });
        
        const data = await response.json();
        
        if (data.success) {
            // Visual feedback
            cardElement.classList.add('reviewed');
            
            // Animate out
            setTimeout(() => {
                cardElement.style.opacity = '0';
                cardElement.style.transform = 'translateX(100px)';
                
                setTimeout(() => {
                    cardElement.remove();
                    
                    // Check if all done
                    const remaining = document.querySelectorAll('.flashcard:not(.reviewed)');
                    if (remaining.length === 0) {
                        showCompletionMessage();
                    }
                }, 300);
            }, 500);
        }
    } catch (err) {
        console.error('Flashcard review error:', err);
        alert('Failed to save review');
    }
}

function showCompletionMessage() {
    const container = document.querySelector('.flashcard-container');
    container.innerHTML = `
        <div class="completion-message">
            <h2>🎉 All Caught Up!</h2>
            <p>No flashcards due today. Great work on your retention.</p>
            <a href="/" class="btn btn-primary">Back to Dashboard</a>
        </div>
    `;
}

// ============================================
// AUTO-SAVE DRAFTS
// ============================================

function autoSaveDraft() {
    const notesField = document.querySelector('textarea[name="notes"]');
    const codeField = document.querySelector('textarea[name="code_submitted"]');
    
    if (notesField || codeField) {
        const draft = {
            timestamp: new Date().toISOString(),
            notes: notesField ? notesField.value : '',
            code: codeField ? codeField.value : ''
        };
        
        localStorage.setItem('draftNotes', JSON.stringify(draft));
        console.log('Draft auto-saved');
    }
}

// Restore draft on page load
function restoreDraft() {
    const draft = localStorage.getItem('draftNotes');
    if (!draft) return;
    
    try {
        const data = JSON.parse(draft);
        const notesField = document.querySelector('textarea[name="notes"]');
        const codeField = document.querySelector('textarea[name="code_submitted"]');
        
        if (data.notes && notesField && !notesField.value) {
            notesField.value = data.notes;
        }
        if (data.code && codeField && !codeField.value) {
            codeField.value = data.code;
        }
    } catch (e) {
        console.error('Failed to restore draft:', e);
    }
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

function copyToClipboard(button) {
    const codeBlock = button.previousElementSibling;
    if (!codeBlock) return;
    
    const text = codeBlock.textContent;
    
    navigator.clipboard.writeText(text).then(() => {
        const originalText = button.textContent;
        button.textContent = 'Copied!';
        button.classList.add('copied');
        
        setTimeout(() => {
            button.textContent = originalText;
            button.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Copy failed:', err);
        // Fallback
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
    });
}

// Request notification permission for break reminders
if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
}

// Restore any interrupted session on page load
function checkInterruptedSession() {
    const saved = localStorage.getItem('currentSession');
    if (saved) {
        try {
            const data = JSON.parse(saved);
            const startTime = new Date(data.startTime);
            const now = new Date();
            const hoursSince = (now - startTime) / 3600000;
            
            // If session started within last 6 hours, offer to resume
            if (hoursSince < 6 && data.dayId == window.dayId) {
                if (confirm('You have an incomplete session from earlier. Resume it?')) {
                    currentSessionId = data.sessionId;
                    sessionStartTime = startTime.getTime();
                    document.getElementById('fatigue-check')?.classList.add('hidden');
                    document.getElementById('completion-form')?.classList.remove('hidden');
                    startTimer();
                } else {
                    localStorage.removeItem('currentSession');
                }
            } else {
                localStorage.removeItem('currentSession');
            }
        } catch (e) {
            localStorage.removeItem('currentSession');
        }
    }
}

// Run on load
checkInterruptedSession();
restoreDraft();

// Expose for debugging
window.curriculumApp = {
    startTimer,
    stopTimer: () => toggleTimer(),
    calculateDuration,
    currentSessionId: () => currentSessionId
};
