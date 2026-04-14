import { useState, useRef, useEffect } from 'react'
import robbpic from './images/RobbPic.png'
import goldgear from './images/goldgear.jpg'
import cisco from './images/cisco.png'
import sales from './images/sales.png'
import moneytalks from './images/money.png'
import projectman from './images/projman.png'
import kubohub from './images/kubohub.png'
import brewtiful from './images/brewtiful-u.png'

// ═══════════════════════════════════════════════════════════════════════════
// 🖼️  EMBED YOUR IMAGES HERE
// ═══════════════════════════════════════════════════════════════════════════
//
// HOW TO ADD AN IMAGE (same way as RobbPic.png):
//   1. Drop your image file into the ./images/ folder
//   2. Add an import line below, e.g.:
//        import bankingImg from './images/Banking.png'
//   3. Pass it to the matching constant below
//
// ─── Profile photo (shown in Home section) ─────────────────────────────────
const PROFILE_IMAGE = robbpic

// ─── Project screenshots ────────────────────────────────────────────────────
// import bankingImg   from './images/Banking.png'
// import adlaonImg    from './images/Adlaon.png'
// import kubohubImg   from './images/KuboHub.png'
// import brewtifulImg from './images/Brewtiful.png'

const IMG_BANKING   = null   // replace null with: bankingImg
const IMG_ADLAON    = null   // replace null with: adlaonImg
const IMG_KUBOHUB   = kubohub   // replace null with: kubohubImg
const IMG_BREWTIFUL = brewtiful   // replace null with: brewtifulImg
// ═══════════════════════════════════════════════════════════════════════════

const projects = [
  {
    title: 'Banking Management System',
    emoji: '🏦',
    accentFrom: '#dbeafe',
    accentTo: '#e0ecff',
    iconColor: '#2563eb',
    image: IMG_BANKING,
    shortDesc: 'Desktop banking app with full CRUD operations built with Java.',
    tags: ['Java', 'NetBeans', 'JFrame', 'PhpMyAdmin'],
    type: 'Desktop App',
    details:
      'A fully functional banking management system developed using Java with a drag-and-drop GUI built on JFrame via NetBeans IDE. The system supports core banking operations such as account creation, deposits, withdrawals, and balance inquiries. A relational database was integrated using PhpMyAdmin (MySQL) to persist all transaction and account data. This project deepened my understanding of OOP principles and database-driven desktop application development.',
  },
  {
    title: 'Adlaon Optical Web App',
    emoji: '👓',
    accentFrom: '#e0f2fe',
    accentTo: '#f0fdf4',
    iconColor: '#0369a1',
    image: IMG_ADLAON,
    shortDesc: 'Full-stack optical clinic app with appointments and e-commerce.',
    tags: ['HTML', 'CSS', 'JavaScript', 'PHP', 'PhpMyAdmin'],
    type: 'Web App · Group Lead',
    details:
      "Served as Group Lead and Lead Developer for this full-stack web application built for an optical clinic. The platform allows patients to book appointment checkups online and also functions as an e-commerce store where users can browse, select, and add eyeglass frames to their cart. Built using vanilla HTML, CSS, JavaScript, and PHP with a MySQL database managed via PhpMyAdmin. This project sharpened my leadership and full-stack development skills.",
  },
  {
    title: 'KuboHub',
    emoji: '🏡',
    accentFrom: '#eef2ff',
    accentTo: '#f5f3ff',
    iconColor: '#6366f1',
    image: IMG_KUBOHUB,
    shortDesc: 'Airbnb-style rental platform with Customer, Host, and Admin roles.',
    tags: ['React', 'Tailwind CSS', 'Firebase', 'Vite'],
    type: 'Web App',
    details:
      'KuboHub is an Airbnb-inspired rental web application supporting three distinct user roles: Customer, Host, and Admin. Customers can browse and book listings, Hosts can manage their properties, and Admins oversee the entire platform. Built with React and Tailwind CSS for the frontend, powered by Firebase for real-time database, authentication, and cloud storage.',
  },
  {
    title: 'Brewtiful — POS System',
    emoji: '☕',
    accentFrom: '#fefce8',
    accentTo: '#fff7ed',
    iconColor: '#ca8a04',
    image: IMG_BREWTIFUL,
    shortDesc: 'Freelance Electron + React POS with analytics and inventory.',
    tags: ['Electron', 'React', 'Vite', 'Tailwind CSS', 'Supabase'],
    type: 'Desktop App · Freelance',
    details:
      'Brewtiful is a freelance project — a feature-rich Point of Sale (POS) system built as an Electron desktop application using React + Vite and styled with Tailwind CSS. The app enables cashiers to process transactions, manage orders, and perform daily sales operations. It includes a comprehensive analytics dashboard, an inventory management module, and a reservations system. Supabase was used as the backend for real-time data storage and authentication.',
  },
]

const achievements = [
  {
    num: '01',
    title: 'Gold Gear Awards 2025',
    desc: 'Received the Gold Gear Award for outstanding performance and dedication in my academics at Bulacan State University.',
    image: goldgear,
  },
  {
    num: '02',
    title: 'Cisco Packet Tracer',
    desc: 'Completed the Cisco Packet Tracer course, demonstrating proficiency in network simulation and design.',
    image: cisco,
  },
  {
    num: '03',
    title: 'Freelance Developer — Brewtiful POS',
    desc: 'Delivered Brewtiful — a production-ready POS desktop app — as a freelance project for a real client.',
    image: null,
  },
  {
    num: '04',
    title: 'Project Management - JA Philippines',
    desc: 'Completed the Project Management course by JA Philippines, gaining skills in planning.',
    image: projectman,
  },
  {
    num: '05',
    title: 'Sales Marketing Strategy - JA Philippines',
    desc: 'Completed the Sales Marketing Strategy course by JA Philippines, learning effective marketing techniques and strategies.',
    image: sales,
  },
  {
    num: '06',
    title: 'Money Talks - JA Philippines',
    desc: 'Completed the Money Talks course by JA Philippines, learning effective financial management techniques and strategies.',
    image: moneytalks,
  },
]

const navItems = [
  { id: 'home',         label: 'Home' },
  { id: 'about',        label: 'About' },
  { id: 'skills',       label: 'Skills' },
  { id: 'projects',     label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'goals',        label: 'Goals' },
  { id: 'thanks',       label: 'Thank You' },
]

const skillCategories = [
  {
    label: 'Frontend', count: 6,
    accent: '#185FA5', bg: '#E6F1FB', border: '#B5D4F4',
    skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS', 'Bootstrap'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#185FA5" strokeWidth="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>
  },
  {
    label: 'Backend', count: 4,
    accent: '#0F6E56', bg: '#E1F5EE', border: '#9FE1CB',
    skills: ['PHP', 'Node.js', 'Python', 'REST APIs'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.8"><rect x="2" y="3" width="20" height="14" rx="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>
  },
  {
    label: 'Database', count: 3,
    accent: '#854F0B', bg: '#FAEEDA', border: '#FAC775',
    skills: ['MySQL', 'PostgreSQL', 'SQLite'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#854F0B" strokeWidth="1.8"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4.03 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4.03 3 9 3s9-1.34 9-3"/></svg>
  },
  {
    label: 'Mobile & Desktop', count: 3,
    accent: '#534AB7', bg: '#EEEDFE', border: '#AFA9EC',
    skills: ['Electron'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#534AB7" strokeWidth="1.8"><rect x="5" y="2" width="14" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18" strokeLinecap="round" strokeWidth="2.4"/></svg>
  },
  {
    label: 'Tools & DevOps', count: 5,
    accent: '#534AB7', bg: '#EEEDFE', border: '#CECBF6',
    skills: ['Git', 'GitHub', 'VS Code', 'Figma'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#534AB7" strokeWidth="1.8"><circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 010 14.14M4.93 4.93a10 10 0 000 14.14"/></svg>
  },
  {
    label: 'Languages', count: 4,
    accent: '#993C1D', bg: '#FAECE7', border: '#F5C4B3',
    skills: ['JavaScript', 'PHP', 'Python', 'Java'],
    icon: <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#993C1D" strokeWidth="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  },
]

// ─── Profile Photo ─────────────────────────────────────────────────────────
function ProfilePhoto({ src }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
      <div style={{
        width: 280, height: 340, borderRadius: 24, overflow: 'hidden',
        border: '3px solid #fff', outline: '2px solid #bfdbfe',
        background: '#dbeafe', flexShrink: 0,
      }}>
        {src
          ? <img src={src} alt="profile" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center top', display: 'block' }} />
          : <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#93c5fd" strokeWidth="1.2"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>
            </div>
        }
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, width: 280 }}>
        {[
          { val: 'BSIT', label: 'Bulacan State University', valColor: '#1d4ed8', dotBg: '#2563eb', dotRing: '#bfdbfe', hoverBg: '#E6F1FB' },
          { val: 'Web',  label: 'Full-stack dev',           valColor: '#15803d', dotBg: '#16a34a', dotRing: '#bbf7d0', hoverBg: '#EAF3DE' },
        ].map(({ val, label, valColor, dotBg, dotRing, hoverBg }) => (
          <div
            key={val}
            style={{ background: '#fff', border: '1px solid #e2eaf6', borderRadius: 14, padding: '14px 16px', textAlign: 'center', position: 'relative', overflow: 'hidden', cursor: 'default', transition: 'border-color .2s, transform .2s' }}
            onMouseEnter={e => {
              e.currentTarget.style.borderColor = dotRing
              e.currentTarget.style.transform = 'translateY(-2px)'
              e.currentTarget.querySelector('.overlay').style.opacity = '1'
            }}
            onMouseLeave={e => {
              e.currentTarget.style.borderColor = '#e2eaf6'
              e.currentTarget.style.transform = 'none'
              e.currentTarget.querySelector('.overlay').style.opacity = '0'
            }}
          >
            <div className="overlay" style={{ position: 'absolute', inset: 0, background: hoverBg, opacity: 0, transition: 'opacity .2s', pointerEvents: 'none' }} />
            <div style={{ width: 6, height: 6, borderRadius: '50%', background: dotBg, boxShadow: `0 0 0 3px ${dotRing}`, margin: '0 auto 8px', position: 'relative', zIndex: 1 }} />
            <div style={{ fontSize: 18, fontWeight: 800, color: valColor, lineHeight: 1, marginBottom: 4, position: 'relative', zIndex: 1 }}>{val}</div>
            <div style={{ fontSize: 10, color: '#94a3b8', fontWeight: 500, letterSpacing: '0.03em', lineHeight: 1.3, position: 'relative', zIndex: 1 }}>{label}</div>
          </div>
        ))}
      </div>

      <div style={{ background: '#fff', border: '1px solid #e2eaf6', borderRadius: 14, padding: '10px 14px', width: 280, display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ width: 36, height: 36, borderRadius: 9, background: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2563eb" strokeWidth="1.8"><path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0118 0z"/><circle cx="12" cy="10" r="3"/></svg>
        </div>
        <div>
          <div style={{ fontSize: 11, color: '#94a3b8', marginBottom: 2 }}>Based in</div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#0f172a' }}>Philippines</div>
        </div>
        <div style={{ marginLeft: 'auto', width: 8, height: 8, borderRadius: '50%', background: '#22c55e' }} />
      </div>
    </div>
  )
}

// ─── Achievement Card ───────────────────────────────────────────────────────
function AchievementCard({ num, title, desc, image }) {
  const inputRef = useRef()
  const [uploadedSrc, setUploadedSrc] = useState(null)

  const handleFile = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = (ev) => setUploadedSrc(ev.target.result)
    reader.readAsDataURL(file)
  }

  const displaySrc = image || uploadedSrc

  return (
    <div
      style={{
        background: '#fff',
        border: '1px solid #dde7f7',
        borderRadius: 18,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        transition: 'box-shadow 0.2s, transform 0.2s',
      }}
      onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 6px 20px rgba(37,99,235,0.08)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
      onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}
    >
      {/* ── Certificate image — landscape, big ── */}
      <div
        onClick={() => !displaySrc && inputRef.current?.click()}
        style={{
          width: '100%',
          aspectRatio: '16/10',
          background: displaySrc ? undefined : 'linear-gradient(135deg,#eef2ff 0%,#f5f3ff 100%)',
          borderBottom: '1px solid #e8eef8',
          overflow: 'hidden',
          cursor: displaySrc ? 'default' : 'pointer',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 6,
          position: 'relative',
          flexShrink: 0,
        }}
      >
        {displaySrc ? (
          <img
            src={displaySrc}
            alt={title}
            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        ) : (
          <>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: '#fff', border: '1.5px dashed #a5b4fc',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6366f1" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <circle cx="8.5" cy="8.5" r="1.5" />
                <polyline points="21 15 16 10 5 21" />
              </svg>
            </div>
            <span style={{ fontSize: 11, color: '#64748b', fontWeight: 500 }}>Click to upload certificate</span>
          </>
        )}
        <input ref={inputRef} type="file" accept="image/*" style={{ display: 'none' }} onChange={handleFile} />
      </div>

      {/* ── Title + description ── */}
      <div style={{ padding: '1rem 1.2rem 1.25rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
          <div style={{
            width: 26, height: 26, borderRadius: 7,
            background: '#eff6ff', color: '#2563eb',
            fontSize: 10, fontWeight: 700,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
          }}>{num}</div>
          <p style={{ fontWeight: 700, color: '#0f1f3d', fontSize: 14, margin: 0, lineHeight: 1.3 }}>{title}</p>
        </div>
        <p style={{ color: '#64748b', fontSize: 12, lineHeight: 1.6, margin: 0 }}>{desc}</p>
      </div>
    </div>
  )
}

// ─── Project Card ──────────────────────────────────────────────────────────
function ProjectCard({ project, onClick }) {
  const [hovered, setHovered] = useState(false)
 
  return (
    <div
      onClick={() => onClick(project)}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        position: 'relative',
        borderRadius: 20,
        overflow: 'hidden',
        cursor: 'pointer',
        aspectRatio: '3/2',        // wider, taller cards
        border: `1.5px solid ${hovered ? '#93c5fd' : '#dde7f7'}`,
        boxShadow: hovered
          ? '0 20px 56px rgba(37,99,235,0.18)'
          : '0 2px 12px rgba(37,99,235,0.05)',
        transform: hovered ? 'translateY(-6px) scale(1.015)' : 'none',
        transition: 'all 0.35s cubic-bezier(0.34,1.46,0.64,1)',
        background: '#fff',
      }}
    >
      {/* ── Image / Gradient background ── */}
      {project.image ? (
        <img
          src={project.image}
          alt={project.title}
          style={{
            width: '100%', height: '100%', objectFit: 'cover', display: 'block',
            transition: 'transform 0.5s ease',
            transform: hovered ? 'scale(1.08)' : 'scale(1)',
          }}
        />
      ) : (
        <div style={{
          width: '100%', height: '100%',
          background: `linear-gradient(135deg, ${project.accentFrom} 0%, ${project.accentTo} 100%)`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{
            fontSize: '4.5rem',
            opacity: hovered ? 0.2 : 0.55,
            transition: 'opacity 0.3s, transform 0.3s',
            transform: hovered ? 'scale(1.15) rotate(-6deg)' : 'scale(1)',
          }}>{project.emoji}</span>
        </div>
      )}
 
      {/* ── Hover overlay ── */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(to top, rgba(8,15,45,0.92) 0%, rgba(8,15,45,0.52) 50%, transparent 100%)',
        opacity: hovered ? 1 : 0,
        transition: 'opacity 0.35s ease',
        display: 'flex', flexDirection: 'column', justifyContent: 'flex-end',
        padding: '1.5rem',
      }}>
        <span style={{
          fontSize: 9.5, fontWeight: 700, letterSpacing: '0.12em',
          textTransform: 'uppercase', color: 'rgba(147,197,253,0.9)',
          marginBottom: 6,
          transform: hovered ? 'translateY(0)' : 'translateY(8px)',
          transition: 'transform 0.3s ease 0.04s',
        }}>{project.type}</span>
 
        <p style={{
          fontWeight: 800, color: '#fff', fontSize: 16, lineHeight: 1.25,
          marginBottom: 8,
          transform: hovered ? 'translateY(0)' : 'translateY(10px)',
          transition: 'transform 0.3s ease 0.07s',
        }}>{project.title}</p>
 
        <p style={{
          fontSize: 12.5, color: 'rgba(203,213,225,0.85)', lineHeight: 1.55,
          marginBottom: 12,
          transform: hovered ? 'translateY(0)' : 'translateY(12px)',
          transition: 'transform 0.3s ease 0.1s',
        }}>{project.shortDesc}</p>
 
        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 5,
          transform: hovered ? 'translateY(0)' : 'translateY(14px)',
          transition: 'transform 0.3s ease 0.12s',
          marginBottom: 14,
        }}>
          {project.tags.slice(0, 3).map(t => (
            <span key={t} style={{
              fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 6,
              background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.18)',
              color: '#e2e8f0',
            }}>{t}</span>
          ))}
          {project.tags.length > 3 && (
            <span style={{
              fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 6,
              background: 'rgba(37,99,235,0.4)', border: '1px solid rgba(147,197,253,0.3)',
              color: '#93c5fd',
            }}>+{project.tags.length - 3}</span>
          )}
        </div>
 
        {/* ── CTA pill ── */}
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          background: 'rgba(37,99,235,0.9)', border: '1px solid rgba(147,197,253,0.4)',
          borderRadius: 20, padding: '6px 14px', width: 'fit-content',
          transform: hovered ? 'translateY(0)' : 'translateY(14px)',
          transition: 'transform 0.3s ease 0.14s',
        }}>
          <span style={{ fontSize: 11, fontWeight: 700, color: '#fff' }}>View details</span>
          <span style={{ fontSize: 12, color: '#93c5fd' }}>→</span>
        </div>
      </div>
 
      {/* ── Always-visible type badge (top-left) ── */}
      <div style={{
        position: 'absolute', top: 12, left: 12,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(8px)',
        border: '1px solid rgba(37,99,235,0.15)',
        borderRadius: 20, padding: '4px 10px',
        opacity: hovered ? 0 : 1,
        transition: 'opacity 0.2s',
      }}>
        <span style={{ fontSize: 10, fontWeight: 700, color: '#1d4ed8', letterSpacing: '0.05em' }}>
          {project.emoji} {project.type}
        </span>
      </div>
    </div>
  )
}

// ─── Modal ─────────────────────────────────────────────────────────────────
function Modal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = project ? 'hidden' : ''
    const handleKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleKey)
    }
  }, [project])
 
  if (!project) return null
 
  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(8,15,45,0.65)',
        zIndex: 50, display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '1.5rem', backdropFilter: 'blur(10px)',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#fff',
          border: '1px solid #dde7f7',
          borderRadius: 28,
          width: '100%',
          maxWidth: 780,           // wider modal
          maxHeight: '90vh',
          overflowY: 'auto',
          boxShadow: '0 32px 100px rgba(8,15,45,0.22)',
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* ── Hero image — tall & full-width ── */}
        <div style={{
          width: '100%',
          height: 380,             // much taller hero
          position: 'relative',
          overflow: 'hidden',
          borderRadius: '28px 28px 0 0',
          flexShrink: 0,
        }}>
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
            />
          ) : (
            <div style={{
              width: '100%', height: '100%',
              background: `linear-gradient(135deg, ${project.accentFrom} 0%, ${project.accentTo} 100%)`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <span style={{ fontSize: '6rem' }}>{project.emoji}</span>
            </div>
          )}
 
          {/* Gradient scrim at bottom of hero */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            height: '45%',
            background: 'linear-gradient(to top, rgba(255,255,255,0.95) 0%, transparent 100%)',
          }} />
 
          {/* Title floating over image bottom */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0, right: 0,
            padding: '1.5rem 2.2rem 1rem',
          }}>
            <span style={{
              fontSize: 10, fontWeight: 700, padding: '4px 12px', borderRadius: 20,
              letterSpacing: '0.08em', textTransform: 'uppercase',
              background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe',
              display: 'inline-block', marginBottom: 8,
            }}>{project.type}</span>
            <h3 style={{
              fontSize: 26, fontWeight: 800, color: '#0f1f3d',
              margin: 0, lineHeight: 1.15,
            }}>{project.title}</h3>
          </div>
 
          {/* Close button */}
          <button
            onClick={onClose}
            style={{
              position: 'absolute', top: 16, right: 16,
              width: 38, height: 38,
              background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(6px)',
              border: '1px solid rgba(0,0,0,0.1)', borderRadius: 12,
              cursor: 'pointer', fontSize: 15, color: '#475569',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'background 0.15s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = '#fff'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.92)'}
          >✕</button>
        </div>
 
        {/* ── Body ── */}
        <div style={{ padding: '1.4rem 2.2rem 2.4rem', flex: 1 }}>
          <p style={{
            fontSize: 14.5, color: '#475569', lineHeight: 1.85,
            marginBottom: 24,
          }}>{project.details}</p>
 
          {/* Tags */}
          <div style={{ marginBottom: 8 }}>
            <p style={{
              fontSize: 10.5, fontWeight: 700, textTransform: 'uppercase',
              letterSpacing: '0.1em', color: '#94a3b8', marginBottom: 10,
            }}>Tech Stack</p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
              {project.tags.map(t => (
                <span key={t} style={{
                  fontSize: 12.5, padding: '5px 15px', borderRadius: 20,
                  background: '#f0f6ff', border: '1px solid #bfdbfe',
                  color: '#1d4ed8', fontWeight: 600,
                }}>{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── App ───────────────────────────────────────────────────────────────────
export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)

  const scrollToSection = (id) => document.getElementById('section-' + id)?.scrollIntoView({ behavior: 'smooth' })

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY + 80
      for (const item of navItems) {
        const el = document.getElementById('section-' + item.id)
        if (!el) continue
        if (scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
          setActiveSection(item.id)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const eyebrow = {
    fontSize: 11, fontWeight: 500, letterSpacing: '0.14em',
    textTransform: 'uppercase', color: '#2563eb', marginBottom: 8,
  }
  const h2Style = {
    fontSize: 28, fontWeight: 600, color: '#0f172a',
    marginBottom: 28, lineHeight: 1.2,
  }

  const experiences = [
    { icon: '💼', title: 'Group Lead & Lead Developer', sub: 'Adlaon Optical Web App', tag: 'Capstone', tagBg: '#E6F1FB', tagColor: '#0C447C' },
    { icon: '🚀', title: 'Freelance Developer', sub: 'Brewtiful POS System', tag: 'Freelance', tagBg: '#EAF3DE', tagColor: '#27500A' },
    { icon: '🛠️', title: '4 Full Project Builds', sub: 'Web, desktop & mobile', tag: 'Projects', tagBg: '#EEEDFE', tagColor: '#3C3489' },
  ]

  const education = [
    { dot: '#378ADD', title: 'BS Information Technology', sub: 'Bulacan State University', badge: 'College', badgeBg: '#E6F1FB', badgeColor: '#0C447C' },
    { dot: '#1D9E75', title: 'Senior & Junior High School', sub: 'Immaculate Conception School of Baliwag', badge: 'SHS · JHS', badgeBg: '#EAF3DE', badgeColor: '#27500A' },
    { dot: '#D85A30', title: 'Elementary', sub: "St. Mary's College of Baliwag", badge: 'Grade School', badgeBg: '#FAECE7', badgeColor: '#712B13' },
  ]

  const chips = [
    { label: 'Web development', blue: true },
    { label: 'Full-stack', blue: true },
    { label: 'Software engineering' },
    { label: 'Open to work' },
    { label: 'Philippines' },
    { label: 'Filipino · English' },
  ]

  return (
    <div style={{ minHeight: '100vh', fontFamily: "'Inter', system-ui, sans-serif", background: '#f0f4ff', color: '#1e2d4a' }}>

      {/* ── NAV ─────────────────────────────────────────────────────────── */}
      <nav style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 40,
        background: 'rgba(240,244,255,0.95)', backdropFilter: 'blur(16px)',
        borderBottom: '1px solid rgba(210,218,240,0.8)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '0 2rem', height: 52,
      }}>
        <span style={{ fontWeight: 800, fontSize: 17, color: '#2563eb', letterSpacing: '0.05em' }}>RJ.</span>
        <div style={{ display: 'flex', gap: 2 }}>
          {navItems.map(item => (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              style={{
                background: activeSection === item.id ? '#eff6ff' : 'transparent',
                border: 'none',
                color: activeSection === item.id ? '#2563eb' : '#64748b',
                fontSize: 11.5, padding: '5px 10px', borderRadius: 7,
                cursor: 'pointer', fontWeight: activeSection === item.id ? 700 : 500,
                transition: 'all 0.15s',
              }}
            >{item.label}</button>
          ))}
        </div>
      </nav>

      {/* ── HOME ────────────────────────────────────────────────────────── */}
      <section id="section-home" style={{
        minHeight: '100vh', display: 'flex', alignItems: 'center',
        paddingTop: 80, paddingBottom: 64,
        background: 'linear-gradient(160deg,#f0f4ff 0%,#e8f0fe 55%,#f5f3ff 100%)',
        borderBottom: '1px solid #dde7f7',
      }}>
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: '4rem', alignItems: 'center' }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 20, padding: '4px 12px', marginBottom: 20 }}>
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ fontSize: 11, fontWeight: 600, color: '#1d4ed8', letterSpacing: '0.08em' }}>OPEN TO OPPORTUNITIES</span>
              </div>
              <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, lineHeight: 1.08, color: '#0f1f3d', marginBottom: 6 }}>Hi, I'm</h1>
              <h1 style={{ fontSize: 'clamp(28px,5vw,52px)', fontWeight: 800, lineHeight: 1.08, background: 'linear-gradient(135deg,#1d4ed8,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 22 }}>
                Robb Jullian<br />Haaiah P. Olazo
              </h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                {['Web Developer', 'Software Developer', 'Software Engineer'].map(r => (
                  <span key={r} style={{ fontSize: 10, fontWeight: 700, padding: '5px 13px', borderRadius: 20, letterSpacing: '0.07em', textTransform: 'uppercase', background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' }}>{r}</span>
                ))}
              </div>
              <p style={{ color: '#475569', fontSize: 15.5, lineHeight: 1.75, maxWidth: 440, marginBottom: 22 }}>
                Passionate about building clean, functional, and impactful digital experiences.
              </p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 28 }}>
                <div style={{ width: 32, height: 32, borderRadius: 9, background: '#dbeafe', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14 }}>✉</div>
                <span style={{ fontSize: 13.5, color: '#2563eb', fontWeight: 600 }}>robbjullian730@gmail.com</span>
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button
                  onClick={() => scrollToSection('projects')}
                  style={{ background: '#2563eb', border: 'none', color: '#fff', padding: '12px 28px', borderRadius: 11, fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'background 0.2s, transform 0.15s' }}
                  onMouseEnter={e => { e.target.style.background = '#1d4ed8'; e.target.style.transform = 'translateY(-1px)' }}
                  onMouseLeave={e => { e.target.style.background = '#2563eb'; e.target.style.transform = 'none' }}
                >View Projects</button>
                <button
                  onClick={() => scrollToSection('about')}
                  style={{ background: '#fff', border: '1.5px solid #bfdbfe', color: '#2563eb', padding: '12px 28px', borderRadius: 11, fontSize: 13, fontWeight: 700, cursor: 'pointer', transition: 'all 0.2s' }}
                  onMouseEnter={e => { e.currentTarget.style.background = '#eff6ff'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                  onMouseLeave={e => { e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'none' }}
                >About Me</button>
              </div>
            </div>
            <ProfilePhoto src={PROFILE_IMAGE} />
          </div>
        </div>
      </section>

      {/* ── ABOUT ───────────────────────────────────────────────────────── */}
      <section id="section-about" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', background: '#fff' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <p style={eyebrow}>About me</p>
          <h2 style={h2Style}>Who I am</h2>

          <div style={{ border: '1px solid #e8eef8', borderRadius: 16, padding: '2.4rem 2.6rem', marginBottom: 14, background: '#fff' }}>
            <p style={{ fontSize: 22, fontWeight: 600, color: '#0f172a', lineHeight: 1.5, marginBottom: 16 }}>
              I'm an <span style={{ color: '#2563eb' }}>IT student</span> passionate about{' '}
              <span style={{ color: '#2563eb' }}>web development</span> and software engineering —
              building applications that solve real-world problems.
            </p>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.8, maxWidth: 680 }}>
              From full-stack web apps to desktop tools, I focus on crafting responsive, user-friendly interfaces
              backed by reliable backend systems. Whether it's leading a team capstone or shipping a freelance
              product, I bring both technical depth and ownership to everything I build.
            </p>
            <div style={{ width: 40, height: 2, background: '#2563eb', borderRadius: 2, margin: '22px 0' }} />
            <p style={{ fontSize: 14, fontWeight: 600, color: '#0f172a', lineHeight: 1.75, maxWidth: 620 }}>
              My goal: to land a meaningful IT role in the Philippines, grow through hands-on industry experience,{' '}
              <span style={{ color: '#64748b', fontWeight: 400 }}>and one day contribute to the world's leading tech companies.</span>
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 22 }}>
              {chips.map(({ label, blue }) => (
                <span key={label} style={{
                  fontSize: 11.5, padding: '4px 12px', borderRadius: 20,
                  border: `1px solid ${blue ? '#B5D4F4' : '#e2e8f0'}`,
                  color: blue ? '#0C447C' : '#64748b',
                  background: blue ? '#E6F1FB' : '#f8faff',
                }}>{label}</span>
              ))}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {/* Experience */}
            <div style={{ background: '#fff', border: '1px solid #e8eef8', borderRadius: 16, padding: '1.5rem 1.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#FAEEDA', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#BA7517" strokeWidth="1.8"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"/></svg>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#854F0B' }}>Experience</span>
              </div>
              {experiences.map((item, i, arr) => (
                <div key={item.title} style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0', borderBottom: i < arr.length - 1 ? '1px solid #f1f5f9' : 'none', paddingTop: i === 0 ? 0 : 12 }}>
                  <div style={{ width: 36, height: 36, borderRadius: 8, background: '#f8faff', border: '1px solid #e8eef8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 15 }}>{item.icon}</div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#0f172a', margin: '0 0 2px' }}>{item.title}</p>
                    <p style={{ fontSize: 11.5, color: '#94a3b8', margin: 0 }}>{item.sub}</p>
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 20, background: item.tagBg, color: item.tagColor, whiteSpace: 'nowrap' }}>{item.tag}</span>
                </div>
              ))}
            </div>

            {/* Education */}
            <div style={{ background: '#fff', border: '1px solid #e8eef8', borderRadius: 16, padding: '1.5rem 1.6rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: '#E1F5EE', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#0F6E56" strokeWidth="1.8"><path d="M22 10v6M2 10l10-5 10 5-10 5-10-5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>
                </div>
                <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.13em', textTransform: 'uppercase', color: '#0F6E56' }}>Education</span>
              </div>
              {education.map((item, i, arr) => (
                <div key={item.title} style={{ display: 'flex', alignItems: 'stretch' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: 20, flexShrink: 0 }}>
                    <div style={{ width: 8, height: 8, borderRadius: '50%', background: item.dot, boxShadow: `0 0 0 3px ${item.dot}22`, marginTop: 5, flexShrink: 0 }} />
                    {i < arr.length - 1 && <div style={{ width: 1.5, flex: 1, minHeight: 12, background: item.dot, opacity: 0.3, margin: '3px 0' }} />}
                  </div>
                  <div style={{ paddingLeft: 12, paddingBottom: i < arr.length - 1 ? 18 : 0 }}>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#0f172a', margin: '0 0 2px' }}>{item.title}</p>
                    <p style={{ fontSize: 11.5, color: '#64748b', margin: 0, lineHeight: 1.4 }}>{item.sub}</p>
                    <span style={{ display: 'inline-block', fontSize: 10, fontWeight: 600, padding: '2px 9px', borderRadius: 20, marginTop: 5, background: item.badgeBg, color: item.badgeColor }}>{item.badge}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── SKILLS ──────────────────────────────────────────────────────── */}
      <section id="section-skills" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', background: '#f8faff', borderTop: '1px solid #e2eaf6', borderBottom: '1px solid #e2eaf6' }}>
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <p style={eyebrow}>Skills</p>
          <h2 style={h2Style}>Tech stack</h2>
          <p style={{ fontSize: 13.5, color: '#64748b', marginBottom: 28 }}>Technologies and tools I work with across the stack</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
            {skillCategories.map(({ label, count, accent, bg, border, skills, icon }) => (
              <div
                key={label}
                style={{ background: '#fff', border: '1px solid #e8eef8', borderRadius: 14, padding: '1.4rem 1.5rem', transition: 'border-color .18s, transform .18s', cursor: 'default' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = border; e.currentTarget.style.transform = 'translateY(-2px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#e8eef8'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 11, marginBottom: 14 }}>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>{icon}</div>
                  <div>
                    <p style={{ fontSize: 13, fontWeight: 600, color: '#0f172a', marginBottom: 2 }}>{label}</p>
                    <p style={{ fontSize: 11, color: '#94a3b8' }}>{count} technologies</p>
                  </div>
                </div>
                <div style={{ height: 1, background: '#f1f5f9', marginBottom: 14 }} />
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                  {skills.map(s => (
                    <span
                      key={s}
                      style={{ fontSize: 11.5, fontWeight: 500, padding: '4px 11px', borderRadius: 20, background: '#f8faff', border: '1px solid #e8eef8', color: '#475569', transition: 'all .15s', cursor: 'default' }}
                      onMouseEnter={e => { e.target.style.background = bg; e.target.style.borderColor = border; e.target.style.color = accent }}
                      onMouseLeave={e => { e.target.style.background = '#f8faff'; e.target.style.borderColor = '#e8eef8'; e.target.style.color = '#475569' }}
                    >{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ────────────────────────────────────────────────────── */}
      <section id="section-projects" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', background: '#fff' }}>
  <div style={{ maxWidth: 1140, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
    <p style={eyebrow}>Projects</p>
    <h2 style={{ ...h2Style, marginBottom: 6 }}>Highlighted Work</h2>
    <p style={{ color: '#94a3b8', fontSize: 13, marginBottom: 40 }}>Hover to preview · Click for full details</p>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 24 }}>
      {projects.map(p => (
        <ProjectCard key={p.title} project={p} onClick={setSelectedProject} />
      ))}
    </div>
  </div>
</section>

      {/* ── ACHIEVEMENTS ────────────────────────────────────────────────── */}
      <section id="section-achievements" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', background: '#f8faff', borderTop: '1px solid #e2eaf6' }}>
        <div style={{ maxWidth: 920, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <p style={eyebrow}>Achievements</p>
          <h2 style={h2Style}>Certificates, Recognition, and Seminars</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 20, marginBottom: 20 }}>
            {achievements.map(({ num, title, desc, image }) => (
              <AchievementCard key={num} num={num} title={title} desc={desc} image={image} />
            ))}
          </div>
          <div style={{ border: '1.5px dashed #c7d2fe', borderRadius: 12, padding: '1rem', textAlign: 'center' }}>
            <p style={{ fontSize: 12, color: '#94a3b8' }}>More certificates and achievements will be added as I continue growing in my career.</p>
          </div>
        </div>
      </section>

      {/* ── GOALS ───────────────────────────────────────────────────────── */}
      <section id="section-goals" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', background: '#f8faff', borderTop: '1px solid #e2eaf6' }}>
        <div style={{ maxWidth: 960, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <p style={eyebrow}>Career Goals</p>
          <h2 style={h2Style}>Where I'm Headed</h2>
 
          {/* ── Short-Term Goals ── */}
          <div style={{ marginBottom: 32 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#0ea5e9' }} />
              <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#0369a1' }}>Short-Term Goals</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              {[
                {
                  icon: '💼',
                  iconBg: '#dbeafe',
                  title: 'Land My First IT Job',
                  desc: 'Secure a meaningful role as a web or software developer in the Philippines and build real-world professional experience.',
                  accent: '#0ea5e9',
                  tagLabel: 'Career',
                  tagBg: '#e0f2fe',
                  tagColor: '#0369a1',
                },
                {
                  icon: '🌐',
                  iconBg: '#e0f2fe',
                  title: 'Explore the IT Industry',
                  desc: 'Work across different IT companies and domains to broaden my perspective and find where I can make the most impact.',
                  accent: '#06b6d4',
                  tagLabel: 'Growth',
                  tagBg: '#cffafe',
                  tagColor: '#0e7490',
                },
              ].map(({ icon, iconBg, title, desc, accent, tagLabel, tagBg, tagColor }) => (
                <div
                  key={title}
                  style={{
                    background: '#fff',
                    border: '1px solid #dde7f7',
                    borderRadius: 18,
                    padding: '1.5rem 1.6rem',
                    position: 'relative',
                    overflow: 'hidden',
                    transition: 'box-shadow 0.2s, transform 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.boxShadow = '0 8px 32px rgba(14,165,233,0.1)'; e.currentTarget.style.transform = 'translateY(-2px)' }}
                  onMouseLeave={e => { e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.transform = 'none' }}
                >
                  {/* top accent bar */}
                  <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 3, background: `linear-gradient(90deg, ${accent}, transparent)`, borderRadius: '18px 18px 0 0' }} />
                  <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
                    <div style={{ width: 42, height: 42, borderRadius: 12, background: iconBg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>{icon}</div>
                    <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: tagBg, color: tagColor, letterSpacing: '0.06em' }}>{tagLabel}</span>
                  </div>
                  <p style={{ fontWeight: 700, color: '#0f1f3d', fontSize: 15, marginBottom: 8, lineHeight: 1.3 }}>{title}</p>
                  <p style={{ color: '#64748b', fontSize: 13, lineHeight: 1.65, margin: 0 }}>{desc}</p>
                </div>
              ))}
            </div>
          </div>
 
          {/* ── Long-Term Dreams ── */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
              <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#6366f1' }} />
              <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: '#4338ca' }}>Long-Term Dreams</span>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
 
              {/* Dream 1 — Global Tech Giant */}
              <div
                style={{
                  background: 'linear-gradient(145deg, #0f1f3d 0%, #1e3a8a 100%)',
                  borderRadius: 20,
                  padding: '2rem',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(99,102,241,0.22)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
              >
                {/* decorative circle */}
                <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(99,102,241,0.15)' }} />
                <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(147,197,253,0.08)' }} />
 
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16, position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '2rem' }}>🌟</div>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: 'rgba(99,102,241,0.3)', color: '#a5b4fc', border: '1px solid rgba(99,102,241,0.4)', letterSpacing: '0.06em' }}>Dream</span>
                </div>
                <p style={{ fontWeight: 800, color: '#fff', fontSize: 16, marginBottom: 10, lineHeight: 1.3, position: 'relative', zIndex: 1 }}>Work at a Global Tech Giant</p>
                <p style={{ color: 'rgba(203,213,225,0.85)', fontSize: 13, lineHeight: 1.7, margin: 0, position: 'relative', zIndex: 1 }}>
                  My dream is to work for world-leading tech companies like{' '}
                  <span style={{ color: '#93c5fd', fontWeight: 700 }}>Google</span> or{' '}
                  <span style={{ color: '#93c5fd', fontWeight: 700 }}>Meta</span> — contributing to products that impact billions of lives and working alongside the best engineers in the world.
                </p>
                <div style={{ display: 'flex', gap: 8, marginTop: 18, position: 'relative', zIndex: 1 }}>
                  {['Engineering', 'Global Impact', 'Innovation'].map(tag => (
                    <span key={tag} style={{ fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 20, background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(203,213,225,0.8)' }}>{tag}</span>
                  ))}
                </div>
              </div>
 
              {/* Dream 2 — Digital Equity / SDG */}
              <div
                style={{
                  background: 'linear-gradient(145deg, #064e3b 0%, #065f46 100%)',
                  borderRadius: 20,
                  padding: '2rem',
                  position: 'relative',
                  overflow: 'hidden',
                  transition: 'transform 0.2s, box-shadow 0.2s',
                  cursor: 'default',
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 16px 48px rgba(16,185,129,0.2)' }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none' }}
              >
                {/* decorative circle */}
                <div style={{ position: 'absolute', top: -40, right: -40, width: 140, height: 140, borderRadius: '50%', background: 'rgba(16,185,129,0.15)' }} />
                <div style={{ position: 'absolute', bottom: -20, left: -20, width: 80, height: 80, borderRadius: '50%', background: 'rgba(52,211,153,0.08)' }} />
 
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16, position: 'relative', zIndex: 1 }}>
                  <div style={{ fontSize: '2rem' }}>🏫</div>
                  <span style={{ fontSize: 10, fontWeight: 700, padding: '3px 10px', borderRadius: 20, background: 'rgba(16,185,129,0.25)', color: '#6ee7b7', border: '1px solid rgba(16,185,129,0.35)', letterSpacing: '0.06em' }}>Community</span>
                </div>
                <p style={{ fontWeight: 800, color: '#fff', fontSize: 16, marginBottom: 10, lineHeight: 1.3, position: 'relative', zIndex: 1 }}>Bridge the Digital Divide</p>
                <p style={{ color: 'rgba(167,243,208,0.85)', fontSize: 13, lineHeight: 1.7, margin: '0 0 14px', position: 'relative', zIndex: 1 }}>
                  I want to give back to my community by helping bring technology and digital literacy to public schools — ensuring every student has equal access to the tools and knowledge that can change their future.
                </p>
 
                {/* SDG badges */}
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, position: 'relative', zIndex: 1 }}>
                  {[
                    { num: 'SDG 4', label: 'Quality Education', color: '#fbbf24', bg: 'rgba(251,191,36,0.15)', border: 'rgba(251,191,36,0.35)' },
                    { num: 'SDG 10', label: 'Reduced Inequalities', color: '#f87171', bg: 'rgba(248,113,113,0.15)', border: 'rgba(248,113,113,0.35)' },
                    { num: 'SDG 17', label: 'Partnerships', color: '#93c5fd', bg: 'rgba(147,197,253,0.15)', border: 'rgba(147,197,253,0.35)' },
                  ].map(({ num, label, color, bg, border }) => (
                    <div key={num} style={{ display: 'flex', alignItems: 'center', gap: 5, background: bg, border: `1px solid ${border}`, borderRadius: 20, padding: '4px 10px' }}>
                      <span style={{ fontSize: 10, fontWeight: 800, color }}>{num}</span>
                      <span style={{ fontSize: 10, color: 'rgba(209,250,229,0.75)', fontWeight: 500 }}>{label}</span>
                    </div>
                  ))}
                </div>
              </div>
 
            </div>
          </div>
        </div>
      </section>

      {/* ── THANK YOU ───────────────────────────────────────────────────── */}
      <section id="section-thanks" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', padding: '80px 0', textAlign: 'center', background: 'linear-gradient(160deg,#e8f0fe 0%,#f5f3ff 100%)', borderTop: '1px solid #dde7f7' }}>
        <div style={{ maxWidth: 520, margin: '0 auto', padding: '0 2rem', width: '100%' }}>
          <div style={{ fontSize: '3rem', marginBottom: 18 }}>🙏</div>
          <p style={eyebrow}>Thank You</p>
          <h1 style={{ fontSize: 'clamp(28px,5vw,46px)', fontWeight: 800, lineHeight: 1.15, background: 'linear-gradient(135deg,#1d4ed8,#6366f1)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', margin: '12px 0 20px' }}>
            Let's Build<br />Something Great
          </h1>
          <p style={{ color: '#475569', fontSize: 15, lineHeight: 1.75, marginBottom: 30 }}>
            Thank you for taking the time to view my portfolio. I'm eager to contribute, learn, and grow — one line of code at a time.
          </p>

          {/* ── Contact cards ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 30, alignItems: 'center' }}>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/robb-jullian-haaiah-olazo-8b6a433bb/"
              target="_blank"
              rel="noreferrer"
              style={{ textDecoration: 'none', width: '100%', maxWidth: 360 }}
            >
              <div
                style={{ background: '#fff', border: '1px solid #dde7f7', borderRadius: 14, padding: '0.9rem 1.3rem', display: 'flex', alignItems: 'center', gap: 12, transition: 'all 0.2s', cursor: 'pointer' }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.background = '#f0f6ff'; e.currentTarget.style.transform = 'translateY(-1px)' }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = '#dde7f7'; e.currentTarget.style.background = '#fff'; e.currentTarget.style.transform = 'none' }}
              >
                <div style={{ width: 40, height: 40, borderRadius: 11, background: '#dbeafe', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="#1d4ed8">
                    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                  </svg>
                </div>
                <div style={{ textAlign: 'left' }}>
                  <p style={{ fontWeight: 700, color: '#0f1f3d', fontSize: 13, margin: 0 }}>LinkedIn</p>
                  <p style={{ color: '#64748b', fontSize: 11.5, margin: 0 }}>linkedin.com/in/robb-julian</p>
                </div>
                <span style={{ marginLeft: 'auto', color: '#2563eb', fontSize: 15, fontWeight: 700 }}>→</span>
              </div>
            </a>

            {/* Email */}
            <div style={{ width: '100%', maxWidth: 360, background: '#fff', border: '1px solid #dde7f7', borderRadius: 14, padding: '0.9rem 1.3rem', display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: '#eff6ff', border: '1px solid #bfdbfe', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, fontSize: 16 }}>✉</div>
              <div style={{ textAlign: 'left' }}>
                <p style={{ fontWeight: 700, color: '#0f1f3d', fontSize: 13, margin: 0 }}>Email</p>
                <p style={{ color: '#2563eb', fontSize: 11.5, fontWeight: 600, margin: 0 }}>robbjullian730@gmail.com</p>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', paddingTop: 22, borderTop: '1px solid #c7d2fe' }}>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '5px 13px', borderRadius: 20, letterSpacing: '0.07em', textTransform: 'uppercase', background: '#eff6ff', color: '#1d4ed8', border: '1px solid #bfdbfe' }}>Open to Opportunities</span>
            <span style={{ fontSize: 10, fontWeight: 700, padding: '5px 13px', borderRadius: 20, letterSpacing: '0.07em', textTransform: 'uppercase', background: '#f0f9ff', color: '#0369a1', border: '1px solid #bae6fd' }}>Based in the Philippines</span>
          </div>
        </div>
      </section>

      <Modal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}