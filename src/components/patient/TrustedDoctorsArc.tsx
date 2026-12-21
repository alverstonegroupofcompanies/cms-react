import React, { useState, useRef, useEffect, useCallback } from 'react'
import { Link } from 'react-router-dom'
import { getDoctors } from '../../api/client'
import type { Doctor } from '../../api/types'
import { mapDbDoctorToUnified } from '../../utils/doctorDirectoryData'
import Reveal from '../motion/Reveal'
import SplitText from '../motion/SplitText'
import AnimatedCounter from '../motion/AnimatedCounter'
import './trusted-doctors-arc.css'

export interface TrustedDoctor {
  id: string
  name: string
  degree: string
  department: string
  experienceYears: number
  experience: string
  image: string
  rating: number
  reviewsCount: number
  days: string
  room: string
  badge: string
  bio: string
  specializations: string[]
}

export const TRUSTED_DOCTORS: TrustedDoctor[] = [
  {
    id: '1',
    name: 'Dr. Sarah Johnson',
    degree: 'MBBS, MD (General Medicine)',
    department: 'General & Internal Medicine',
    experienceYears: 14,
    experience: '14+ Years Exp',
    image: '/images/doctors/doc-sharma-general.jpg',
    rating: 4.9,
    reviewsCount: 420,
    days: 'Mon – Fri · 09:00 AM – 03:00 PM',
    room: 'OPD 101',
    badge: 'Senior Physician',
    bio: 'Compassionate adult primary care with a focus on preventive wellness, chronic lifestyle care, and holistic treatment.',
    specializations: ['Preventive Health', 'Diabetes Care', 'Hypertension', 'Fever Clinic'],
  },
  {
    id: '4',
    name: 'Dr. Priya Sharma',
    degree: 'MD, DM (Cardiology), FACC',
    department: 'Cardiology & Heart Care',
    experienceYears: 12,
    experience: '12+ Years Exp',
    image: '/images/doctors/doc-priya-cardiology.jpg',
    rating: 5.0,
    reviewsCount: 380,
    days: 'Mon, Tue, Thu · 10:00 AM – 03:00 PM',
    room: 'OPD 102',
    badge: 'Cardiologist',
    bio: 'Interventional cardiology specialist dedicated to non-invasive cardiac diagnostics, ECG analysis, and heart longevity.',
    specializations: ['Echocardiography', 'Heart Longevity', 'Arrhythmia', 'Cardiac Wellness'],
  },
  {
    id: '2',
    name: 'Dr. Ananya Nair',
    degree: 'MBBS, DNB (Family Medicine)',
    department: 'General & Internal Medicine',
    experienceYears: 10,
    experience: '10+ Years Exp',
    image: '/images/doctors/doc-sharma-general.jpg',
    rating: 4.8,
    reviewsCount: 310,
    days: 'Mon, Wed, Fri · 09:00 AM – 04:00 PM',
    room: 'OPD 103',
    badge: 'Family Physician',
    bio: 'Comprehensive family medicine across multiple generations, primary wellness, and preventive care.',
    specializations: ['Family Health', 'Preventive Screenings', 'Viral Care', 'Wellness Counseling'],
  },
  {
    id: '3',
    name: 'Dr. Rajesh Menon',
    degree: 'MBBS, MD (Internal Medicine)',
    department: 'General & Internal Medicine',
    experienceYears: 16,
    experience: '16+ Years Exp',
    image: '/images/doctors/doc-rajesh-internal.jpg',
    rating: 4.9,
    reviewsCount: 510,
    days: 'Tue, Thu, Sat · 09:30 AM – 03:30 PM',
    room: 'OPD 104',
    badge: 'Chief Diagnostician',
    bio: 'Over 16 years diagnosing complex multi-system disorders, endocrine imbalances, and senior patient well-being.',
    specializations: ['Geriatric Care', 'Thyroid Health', 'Metabolic Disorders', 'Infectious Diseases'],
  },
  {
    id: '5',
    name: 'Dr. Arjun Pillai',
    degree: 'MBBS, MD, DM (Cardiology)',
    department: 'Cardiology & Heart Care',
    experienceYears: 15,
    experience: '15+ Years Exp',
    image: '/images/doctors/doc-priya-cardiology.jpg',
    rating: 4.9,
    reviewsCount: 340,
    days: 'Wed, Fri, Sat · 09:00 AM – 02:30 PM',
    room: 'OPD 203',
    badge: 'Senior Cardiologist',
    bio: 'Interventional cardiology, cardiovascular hemodynamics, heart failure management, and outpatient cardiac rehab.',
    specializations: ['Heart Failure', 'Ambulatory BP', 'Treadmill Stress Testing', 'Risk Stratification'],
  },
  {
    id: '6',
    name: 'Dr. Meera Krishnan',
    degree: 'MS (Orthopedics), MCh (Joints)',
    department: 'Orthopedics & Joint Care',
    experienceYears: 11,
    experience: '11+ Years Exp',
    image: '/images/doctors/doc-meera-ortho.jpg',
    rating: 4.8,
    reviewsCount: 290,
    days: 'Mon, Wed, Thu, Fri · 11:00 AM – 05:00 PM',
    room: 'OPD 202',
    badge: 'Orthopedic Surgeon',
    bio: 'Restoring active, pain-free mobility through minimally invasive joint arthroscopy and personalized bone rehabilitation.',
    specializations: ['Joint Mobility', 'Sports Injury', 'Spine Rehabilitation', 'Fracture Healing'],
  },
  {
    id: '7',
    name: 'Dr. Vikram Singh',
    degree: 'MBBS, MS (Orthopedics), DNB',
    department: 'Orthopedics & Joint Care',
    experienceYears: 13,
    experience: '13+ Years Exp',
    image: '/images/doctors/doc-meera-ortho.jpg',
    rating: 4.9,
    reviewsCount: 320,
    days: 'Tue, Thu, Sat · 09:00 AM – 03:00 PM',
    room: 'OPD 204',
    badge: 'Sports Medicine Specialist',
    bio: 'Athletic rehabilitation, tendon healing, fracture management, and ergonomic postural corrections.',
    specializations: ['Rotator Cuff Care', 'Repetitive Strain', 'Foot & Ankle', 'Spine Consultations'],
  },
  {
    id: '8',
    name: 'Dr. Lisa Thomas',
    degree: 'BDS, MDS (Endodontics)',
    department: 'Dental & Oral Health',
    experienceYears: 10,
    experience: '10+ Years Exp',
    image: '/images/doctors/doc-sharma-general.jpg',
    rating: 4.9,
    reviewsCount: 260,
    days: 'Mon, Tue, Wed, Fri · 09:00 AM – 04:30 PM',
    room: 'OPD 201',
    badge: 'Dental Surgeon',
    bio: 'Painless single-sitting root canals, esthetic tooth restorations, ceramic crowns, and preventive dental care.',
    specializations: ['Painless Root Canals', 'Ceramic Crowns', 'Dental Cleanings', 'Cavity Prevention'],
  },
  {
    id: '9',
    name: 'Dr. Arjun Sharma',
    degree: 'BDS, MDS (Orthodontics)',
    department: 'Dental & Oral Health',
    experienceYears: 14,
    experience: '14+ Years Exp',
    image: '/images/doctors/doc-rajesh-internal.jpg',
    rating: 4.8,
    reviewsCount: 215,
    days: 'Tue, Thu, Sat · 10:00 AM – 04:00 PM',
    room: 'OPD 205',
    badge: 'Orthodontist',
    bio: 'Orthodontics specialist providing clear aligners, ceramic braces, and pediatric smile guidance.',
    specializations: ['Clear Aligners', 'Ceramic Braces', 'Bite Correction', 'TMJ Discomfort'],
  },
]

interface TrustedDoctorsArcProps {
  signedIn?: boolean
}

export default function TrustedDoctorsArc({ signedIn = false }: TrustedDoctorsArcProps) {
  const [doctorsList, setDoctorsList] = useState<TrustedDoctor[]>(TRUSTED_DOCTORS)
  // Center card initially selected
  const [activeIndex, setActiveIndex] = useState<number>(() => Math.floor(TRUSTED_DOCTORS.length / 2))
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [windowWidth, setWindowWidth] = useState<number>(
    typeof window !== 'undefined' ? window.innerWidth : 1200
  )
  const bookBaseUrl = signedIn ? '/patient/book' : '/patient/login?next=%2Fpatient%2Fbook'
  const arcStageRef = useRef<HTMLDivElement>(null)

  // Fetch doctors dynamically from database
  useEffect(() => {
    let mounted = true
    getDoctors()
      .then((res) => {
        if (!mounted || !res.data || res.data.length === 0) return
        const mapped: TrustedDoctor[] = res.data.map((dbDoc: Doctor) => {
          const unified = mapDbDoctorToUnified(dbDoc)
          return {
            id: String(dbDoc.id),
            name: dbDoc.name,
            degree: unified.degree,
            department: dbDoc.department?.name || unified.departmentName,
            experienceYears: unified.experienceYears,
            experience: unified.experience,
            image: unified.image,
            rating: unified.rating,
            reviewsCount: unified.reviewsCount,
            days: unified.daysSummary,
            room: dbDoc.room_number ? (dbDoc.room_number.startsWith('OPD') ? dbDoc.room_number : `OPD Suite ${dbDoc.room_number}`) : unified.room,
            badge: unified.badge,
            bio: unified.bio,
            specializations: unified.specializations,
          }
        })
        if (mapped.length > 0) {
          setDoctorsList(mapped)
          setActiveIndex((prev) => (prev < mapped.length ? prev : Math.floor(mapped.length / 2)))
        }
      })
      .catch(() => {})
    return () => {
      mounted = false
    }
  }, [])

  // Track responsive screen width for optimal 3D perspective & spacing
  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth)
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const activeDoc = doctorsList[activeIndex] || doctorsList[0] || TRUSTED_DOCTORS[0]

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev > 0 ? prev - 1 : doctorsList.length - 1))
  }, [doctorsList.length])

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev < doctorsList.length - 1 ? prev + 1 : 0))
  }, [doctorsList.length])

  // Keyboard navigation when stage or page is interacted with
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (document.activeElement?.closest('.tda-section')) {
        if (e.key === 'ArrowLeft') {
          e.preventDefault()
          handlePrev()
        } else if (e.key === 'ArrowRight') {
          e.preventDefault()
          handleNext()
        }
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handlePrev, handleNext])

  // Touch swipe support for mobile & tablet smooth gestures
  const touchStartX = useRef<number | null>(null)
  const touchEndX = useRef<number | null>(null)

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX
  }

  const handleTouchEnd = () => {
    if (touchStartX.current === null || touchEndX.current === null) return
    const diff = touchStartX.current - touchEndX.current
    if (diff > 45) {
      handleNext()
    } else if (diff < -45) {
      handlePrev()
    }
    touchStartX.current = null
    touchEndX.current = null
  }

  return (
    <section className="tda-section" id="doctors" aria-label="Our Trusted Doctors and Specialists">
      <div className="tda-container">
        {/* ==================================================================
            1. TOP HEADER (MATCHING USER SCREENSHOT ARCHITECTURE)
            ================================================================== */}
        <div className="tda-header">
          <SplitText as="h2" className="tda-title">
            Our Trusted Doctors
          </SplitText>

          <Reveal direction="up" distance={14} delay={0.12} duration={0.75}>
            <p className="tda-subtitle">
              Experienced medical specialists across all major clinical disciplines — dedicated to clear diagnosis,
              unhurried consultations, and patient-first care.
            </p>
          </Reveal>

          <Reveal direction="up" distance={16} delay={0.2} duration={0.75} className="tda-cta-wrap">
            <div style={{ display: 'flex', gap: '0.85rem', flexWrap: 'wrap', justifyContent: 'center' }}>
              <Link
                to="/doctors"
                className="tda-pill-btn"
                style={{
                  background: 'linear-gradient(135deg, #8b1e2b 0%, #6e131e 100%)',
                  color: '#ffffff',
                  border: '1.5px solid #8b1e2b',
                  boxShadow: '0 4px 16px rgba(139, 30, 43, 0.3)',
                }}
              >
                <span>All Doctors Directory Page</span>
                <span className="tda-pill-arrow" aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
              <Link to={bookBaseUrl} className="tda-pill-btn">
                <span>Book a Consultation</span>
                <span className="tda-pill-arrow" aria-hidden>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </Reveal>
        </div>

        {/* ==================================================================
            2. THE 3D CURVED PANORAMIC ARC GALLERY
            ================================================================== */}
        <div
          className="tda-arc-stage-wrap"
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Subtle vignette fade masks on left and right for seamless edge blend */}
          <div className="tda-edge-fade tda-edge-fade--left" aria-hidden="true" />
          <div className="tda-edge-fade tda-edge-fade--right" aria-hidden="true" />

          {/* Navigation Arrows */}
          <button
            type="button"
            className="tda-nav-btn tda-nav-btn--prev"
            onClick={handlePrev}
            aria-label="View previous doctor"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>

          <button
            type="button"
            className="tda-nav-btn tda-nav-btn--next"
            onClick={handleNext}
            aria-label="View next doctor"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          {/* The 3D Arc Track */}
          <div className="tda-arc-stage" ref={arcStageRef} role="region" aria-roledescription="carousel">
            <div className="tda-cards-row">
              {doctorsList.map((doc, idx) => {
                const offset = idx - activeIndex
                const absOffset = Math.abs(offset)
                const isActive = idx === activeIndex
                const isHovered = idx === hoveredIndex

                // Fluid 3D Coverflow geometry with cinematic depth and responsive fan spread
                const isMobile = windowWidth < 640
                const isTablet = windowWidth >= 640 && windowWidth < 1024
                const spacing = isMobile ? 120 : isTablet ? 175 : 225

                let translateX = 0
                let translateZ = 0
                let rotateY = 0
                let scale = 1
                let opacity = 1

                if (isActive) {
                  translateX = 0
                  translateZ = isMobile ? 40 : 80
                  rotateY = 0
                  scale = isMobile ? 1.02 : 1.05
                  opacity = 1
                } else {
                  const dir = offset > 0 ? 1 : -1
                  const baseSpread = spacing
                  const extraSpread = absOffset === 1 ? 0 : (absOffset - 1) * (spacing * 0.72)
                  translateX = dir * (baseSpread + extraSpread)

                  translateZ = -absOffset * (isMobile ? 55 : 85)
                  rotateY = dir > 0 ? (isMobile ? -14 : -22) : (isMobile ? 14 : 22)
                  scale = Math.max(isMobile ? 0.82 : 0.76, 1 - absOffset * 0.085)
                  opacity = absOffset > 3 ? 0 : Math.max(0.18, 1 - absOffset * 0.28)
                }

                const zIndex = 30 - absOffset

                return (
                  <article
                    key={doc.id}
                    className={`tda-card ${isActive ? 'tda-card--active' : ''} ${
                      isHovered ? 'tda-card--hovered' : ''
                    }`}
                    style={{
                      transform: `translate3d(${translateX}px, 0, ${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
                      opacity,
                      zIndex,
                      pointerEvents: absOffset > 2 ? 'none' : 'auto',
                      visibility: absOffset > 3 ? 'hidden' : 'visible',
                    }}
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onMouseLeave={() => setHoveredIndex(null)}
                    tabIndex={0}
                    role="button"
                    aria-label={`Select ${doc.name}, ${doc.department}, ${doc.experience}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setActiveIndex(idx)
                      }
                    }}
                  >
                    <div className="tda-card-inner">
                      {/* Portrait Image */}
                      <div className="tda-card-photo-box">
                        <img
                          src={doc.image}
                          alt={`${doc.name} - ${doc.department}`}
                          className="tda-card-photo"
                          loading="lazy"
                          onError={(e) => {
                            const target = e.currentTarget
                            if (!target.src.includes('doc-sharma-general.jpg')) {
                              target.src = '/images/doctors/doc-sharma-general.jpg'
                            }
                          }}
                        />
                      </div>

                      {/* Top Experience Badge Pill */}
                      <div className="tda-card-top-pill">
                        <span className="tda-pill-icon">★</span>
                        <span className="tda-pill-exp">{doc.experience}</span>
                      </div>

                      {/* Bottom Details Dock - Clean clinical typography */}
                      <div className="tda-card-scrim">
                        <div className="tda-card-info">
                          <span className="tda-card-dept">{doc.department}</span>
                          <h3 className="tda-card-name">
                            <Link
                              to={`/doctors/${doc.id}`}
                              style={{ color: 'inherit', textDecoration: 'none' }}
                              onClick={(e) => e.stopPropagation()}
                            >
                              {doc.name}
                            </Link>
                          </h3>
                          <div className="tda-card-meta-row">
                            <span className="tda-card-degree">{doc.degree.split(',')[0]}</span>
                            <span className="tda-card-dot">•</span>
                            <span className="tda-card-exp-highlight">
                              {doc.experience}
                            </span>
                          </div>
                        </div>

                        <Link
                          to={`/doctors/${doc.id}`}
                          className="tda-card-hover-action"
                          aria-label={`View profile of ${doc.name}`}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <span>View Doctor Profile</span>
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <path d="M5 12h14M12 5l7 7-7 7" />
                          </svg>
                        </Link>
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </div>

          {/* Dots Indicator for Mobile & Easy Scanning */}
          <div className="tda-dots-row">
            {doctorsList.map((doc, idx) => (
              <button
                key={doc.id}
                type="button"
                className={`tda-dot ${idx === activeIndex ? 'tda-dot--active' : ''}`}
                onClick={() => setActiveIndex(idx)}
                aria-label={`Select ${doc.name}`}
              />
            ))}
          </div>
        </div>

        {/* ==================================================================
            3. ACTIVE DOCTOR CLINICAL HIGHLIGHT BANNER
            ================================================================== */}
        <div className="tda-spotlight-bar" aria-live="polite">
          <div className="tda-spotlight-left">
            <div className="tda-spotlight-avatar">
              <img
                src={activeDoc.image}
                alt={activeDoc.name}
                onError={(e) => {
                  const target = e.currentTarget
                  if (!target.src.includes('doc-sharma-general.jpg')) {
                    target.src = '/images/doctors/doc-sharma-general.jpg'
                  }
                }}
              />
            </div>
            <div className="tda-spotlight-meta">
              <div className="tda-spotlight-title-row">
                <h4 className="tda-spotlight-name">{activeDoc.name}</h4>
                <span className="tda-spotlight-badge">{activeDoc.badge}</span>
                <span className="tda-spotlight-rating">
                  <svg width="13" height="13" viewBox="0 0 24 24" fill="#F59E0B" stroke="#F59E0B" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <span>
                    <AnimatedCounter value={activeDoc.rating} decimals={1} duration={1.2} />
                  </span>
                  <small>
                    <AnimatedCounter value={activeDoc.reviewsCount} prefix="(" suffix=" patients)" duration={1.4} />
                  </small>
                </span>
              </div>
              <p className="tda-spotlight-dept">
                <strong>{activeDoc.department}</strong> · {activeDoc.degree} · <span className="tda-exp-accent"><AnimatedCounter value={activeDoc.experienceYears} suffix="+ Years Exp" duration={1.2} /></span>
              </p>
              <div className="tda-spotlight-schedule">
                <span className="tda-schedule-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
                  </svg>
                  {activeDoc.days}
                </span>
                <span className="tda-schedule-item">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                  </svg>
                  {activeDoc.room}
                </span>
              </div>
            </div>
          </div>

          <div className="tda-spotlight-action" style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexWrap: 'wrap' }}>
            <Link
              to={`/doctors/${activeDoc.id}`}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                padding: '0.75rem 1.15rem',
                borderRadius: '9999px',
                border: '1.5px solid rgba(139, 30, 43, 0.28)',
                color: '#8b1e2b',
                fontWeight: 700,
                fontSize: '0.86rem',
                textDecoration: 'none',
                background: '#ffffff',
                boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)',
                transition: 'all 0.18s ease',
              }}
            >
              <span>View Doctor Profile</span>
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
            <Link
              to={`${bookBaseUrl}?doctor=${encodeURIComponent(activeDoc.name)}&dept=${encodeURIComponent(
                activeDoc.department
              )}`}
              className="tda-spotlight-book-btn"
            >
              <span>Book with {activeDoc.name}</span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* ==================================================================
            4. THREE BOTTOM PILLARS (PREMIUM CLINICAL CARD DESIGN)
            ================================================================== */}
        <Reveal direction="up" distance={24} stagger={0.08} className="tda-pillars-grid">
          <div className="tda-pillar-card">
            <div className="tda-pillar-card-head">
              <div className="tda-pillar-icon-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <span className="tda-pillar-kicker">Verified Faculty</span>
            </div>
            <h4 className="tda-pillar-title">Board-Certified Specialists</h4>
            <p className="tda-pillar-text">
              Every doctor is thoroughly vetted with postgraduate MD/MS accreditations, fellowships, and verified clinical hospital practice.
            </p>
            <div className="tda-pillar-footer">
              <span className="tda-pillar-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Postgraduate MD / MS Doctors
              </span>
            </div>
          </div>

          <div className="tda-pillar-card">
            <div className="tda-pillar-card-head">
              <div className="tda-pillar-icon-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <rect x="3" y="4" width="18" height="18" rx="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M9 14l2 2 4-4" />
                </svg>
              </div>
              <span className="tda-pillar-kicker">Zero Delay</span>
            </div>
            <h4 className="tda-pillar-title">Guaranteed Slot Scheduling</h4>
            <p className="tda-pillar-text">
              Lock in your exact consultation time online with real-time digital token tracking. Say goodbye to chaotic, overcrowded waiting rooms.
            </p>
            <div className="tda-pillar-footer">
              <span className="tda-pillar-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Live Token Queue Tracking
              </span>
            </div>
          </div>

          <div className="tda-pillar-card">
            <div className="tda-pillar-card-head">
              <div className="tda-pillar-icon-box">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-6h6v6" />
                  <path d="M9 10h.01M15 10h.01M9 14h.01M15 14h.01" />
                </svg>
              </div>
              <span className="tda-pillar-kicker">All-In-One Campus</span>
            </div>
            <h4 className="tda-pillar-title">Unified Campus Care</h4>
            <p className="tda-pillar-text">
              Consultation suites, NABL pathology diagnostics, and our 24/7 clinical pharmacy operate under one seamless, modern roof.
            </p>
            <div className="tda-pillar-footer">
              <span className="tda-pillar-pill">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
                Consultations, Lab & Pharmacy Under 1 Roof
              </span>
            </div>
          </div>
        </Reveal>

        {/* ==================================================================
            5. COMPREHENSIVE DEPARTMENT-WISE DIRECTORY BANNER
            ================================================================== */}
        <div
          className="tda-directory-banner-wrap"
          style={{
            marginTop: '2.75rem',
            background: 'linear-gradient(135deg, #2a0b12 0%, #50101b 50%, #6e131e 100%)',
            borderRadius: '20px',
            padding: 'clamp(1.5rem, 3.5vw, 2.35rem)',
            color: '#ffffff',
            boxShadow: '0 14px 40px rgba(110, 19, 30, 0.22)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
            flexWrap: 'wrap',
          }}
        >
          <div style={{ maxWidth: '650px' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.78rem',
                fontWeight: 750,
                letterSpacing: '0.07em',
                textTransform: 'uppercase',
                color: '#fbcfe8',
                marginBottom: '0.45rem',
              }}
            >
              ★ Hospital-Wide Faculty &amp; Specialists
            </span>
            <h3
              style={{
                fontFamily: 'Fraunces, Georgia, serif',
                fontSize: 'clamp(1.35rem, 2.2vw, 1.85rem)',
                fontWeight: 700,
                margin: '0 0 0.5rem',
                color: '#ffffff',
                lineHeight: 1.2,
              }}
            >
              Looking for a specific doctor or medical department?
            </h3>
            <p
              style={{
                fontSize: '0.94rem',
                lineHeight: 1.55,
                color: 'rgba(254, 226, 226, 0.92)',
                margin: 0,
              }}
            >
              Explore our full directory grouped department by department — General Medicine, Cardiology, Orthopedics, Pediatrics, Dental, Dermatology &amp; Neurology. View verified degrees, weekly consultation schedules, and individual doctor profiles.
            </p>
          </div>

          <Link
            to="/doctors"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.95rem 1.85rem',
              borderRadius: '9999px',
              background: '#ffffff',
              color: '#8b1e2b',
              fontWeight: 800,
              fontSize: '0.95rem',
              textDecoration: 'none',
              boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
              whiteSpace: 'nowrap',
              transition: 'all 0.2s ease',
            }}
          >
            <span>Open All Doctors Directory</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}
