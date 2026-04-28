import React, { useState, useEffect } from 'react'
import { courseData } from './data/courseData'
import './styles.css'

export default function App() {
  const [language, setLanguage] = useState('en')
  const [currentView, setCurrentView] = useState('home')
  const [selectedModule, setSelectedModule] = useState(null)
  const [selectedLesson, setSelectedLesson] = useState(null)
  const [progress, setProgress] = useState({})
  const [isPremiumUnlocked, setIsPremiumUnlocked] = useState(false)

  // Load progress from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('bcc-progress')
    if (saved) setProgress(JSON.parse(saved))
    const premiumSaved = localStorage.getItem('bcc-premium')
    if (premiumSaved) setIsPremiumUnlocked(true)
  }, [])

  // Save progress to localStorage
  const updateProgress = (moduleId, lessonId) => {
    const key = `${moduleId}-${lessonId}`
    const newProgress = { ...progress, [key]: true }
    setProgress(newProgress)
    localStorage.setItem('bcc-progress', JSON.stringify(newProgress))
  }

  const unlockPremium = () => {
    setIsPremiumUnlocked(true)
    localStorage.setItem('bcc-premium', 'true')
  }

  const handleViewLesson = (module, lesson) => {
    setSelectedModule(module)
    setSelectedLesson(lesson)
    setCurrentView('lesson')
  }

  const t = (key) => courseData.translations[language][key] || key

  const renderHome = () => (
    <div className="view home-view">
      <div className="header">
        <h1 className="logo">BCC AI Learning</h1>
        <button className="lang-toggle" onClick={() => setLanguage(language === 'en' ? 'zh' : 'en')}>
          {language === 'en' ? '中文' : 'EN'}
        </button>
      </div>

      <div className="hero">
        <h2>{t('hero_title')}</h2>
        <p>{t('hero_subtitle')}</p>
      </div>

      <div className="modules-grid">
        {courseData.modules.map((module) => {
          const isLocked = module.premium && !isPremiumUnlocked
          const completedLessons = module.lessons.filter(
            (lesson) => progress[`${module.id}-${lesson.id}`]
          ).length
          const progressPercent = Math.round(
            (completedLessons / module.lessons.length) * 100
          )

          return (
            <div
              key={module.id}
              className={`module-card ${isLocked ? 'locked' : ''}`}
              onClick={() => !isLocked && (setSelectedModule(module), setCurrentView('module'))}
            >
              <div className="module-header">
                <h3>{language === 'en' ? module.title_en : module.title_zh}</h3>
                {isLocked && <span className="lock-icon">🔒</span>}
              </div>
              <p className="module-description">
                {language === 'en' ? module.description_en : module.description_zh}
              </p>
              {!isLocked && (
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
              )}
              <p className="progress-text">
                {isLocked
                  ? t('unlock_premium')
                  : `${completedLessons}/${module.lessons.length} ${t('lessons_completed')}`}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )

  const renderModule = () => {
    if (!selectedModule) return null
    const isLocked = selectedModule.premium && !isPremiumUnlocked

    if (isLocked) {
      return renderPaywall()
    }

    return (
      <div className="view module-view">
        <button className="back-button" onClick={() => setCurrentView('home')}>
          ← {t('back')}
        </button>
        <h2>{language === 'en' ? selectedModule.title_en : selectedModule.title_zh}</h2>
        <div className="lessons-list">
          {selectedModule.lessons.map((lesson) => {
            const isCompleted = progress[`${selectedModule.id}-${lesson.id}`]
            return (
              <div
                key={lesson.id}
                className={`lesson-item ${isCompleted ? 'completed' : ''}`}
                onClick={() => handleViewLesson(selectedModule, lesson)}
              >
                <span className="lesson-number">{lesson.id}</span>
                <div className="lesson-info">
                  <h4>{language === 'en' ? lesson.title_en : lesson.title_zh}</h4>
                  <p>{language === 'en' ? lesson.description_en : lesson.description_zh}</p>
                </div>
                {isCompleted && <span className="checkmark">✓</span>}
              </div>
            )
          })}
        </div>
      </div>
    )
  }

  const renderLesson = () => {
    if (!selectedLesson || !selectedModule) return null

    return (
      <div className="view lesson-view">
        <button className="back-button" onClick={() => setCurrentView('module')}>
          ← {t('back')}
        </button>
        <div className="lesson-content">
          <h2>{language === 'en' ? selectedLesson.title_en : selectedLesson.title_zh}</h2>
          <div className="lesson-body" dangerouslySetInnerHTML={{ __html: language === 'en' ? selectedLesson.content_en : selectedLesson.content_zh }} />
          <button
            className="complete-button"
            onClick={() => {
              updateProgress(selectedModule.id, selectedLesson.id)
              setCurrentView('module')
            }}
          >
            {t('mark_complete')}
          </button>
        </div>
      </div>
    )
  }

  const renderPaywall = () => (
    <div className="view paywall-view">
      <button className="back-button" onClick={() => setCurrentView('home')}>
        ← {t('back')}
      </button>
      <div className="paywall-card">
        <h2>{t('premium_title')}</h2>
        <p className="premium-subtitle">{t('premium_subtitle')}</p>
        <div className="features-list">
          <div className="feature">✨ {t('feature_1')}</div>
          <div className="feature">🎯 {t('feature_2')}</div>
          <div className="feature">💬 {t('feature_3')}</div>
        </div>
        <button
          className="cta-button"
          onClick={() => {
            unlockPremium()
            setCurrentView('home')
          }}
        >
          {t('unlock_now')}
        </button>
        <p className="paywall-note">{t('demo_mode')}</p>
      </div>
    </div>
  )

  const renderProfile = () => (
    <div className="view profile-view">
      <button className="back-button" onClick={() => setCurrentView('home')}>
        ← {t('back')}
      </button>
      <div className="profile-card">
        <h2>{t('profile_title')}</h2>
        <p>{t('profile_message')}</p>
        <div className="stats">
          <div className="stat">
            <span className="stat-value">
              {Object.values(progress).filter(Boolean).length}
            </span>
            <span className="stat-label">{t('lessons_completed')}</span>
          </div>
          <div className="stat">
            <span className="stat-value">{isPremiumUnlocked ? '✓' : '✗'}</span>
            <span className="stat-label">{t('premium_status')}</span>
          </div>
        </div>
        <button
          className="secondary-button"
          onClick={() => {
            localStorage.clear()
            setProgress({})
            setIsPremiumUnlocked(false)
            setCurrentView('home')
          }}
        >
          {t('reset_progress')}
        </button>
      </div>
    </div>
  )

  return (
    <div className="app-container">
      <div className="phone-frame">
        {currentView === 'home' && renderHome()}
        {currentView === 'module' && renderModule()}
        {currentView === 'lesson' && renderLesson()}
        {currentView === 'paywall' && renderPaywall()}
        {currentView === 'profile' && renderProfile()}
      </div>
    </div>
  )
}
