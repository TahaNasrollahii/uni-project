import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { teachers, teacherCategories } from '../data/teachers'

function toPersian(n) { return n.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) }

export default function TeachersPage() {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('all')
  const [viewMode, setViewMode] = useState('grid')
  const [modalTeacher, setModalTeacher] = useState(null)

  const filtered = useMemo(() => {
    return teachers.filter(t => {
      const catMatch = activeCat === 'all' || t.cat === activeCat
      const searchMatch = !search || t.name.includes(search) || t.role.includes(search) || t.tags.some(tag => tag.includes(search))
      return catMatch && searchMatch
    })
  }, [activeCat, search])

  const featured = teachers[0]

  return (
    <div className="teachers-page">
      <section className="page-hero">
        <div className="breadcrumb"><Link to="/">خانه</Link><i>›</i><span>اساتید</span></div>
        <h1>با <em>اساتید برجسته</em> ما آشنا شوید</h1>
        <p>متخصصانی که نه فقط درس می‌دهند — از تجربه واقعی خود در صنعت می‌گویند و مسیر حرفه‌ای شما را روشن می‌کنند.</p>
        <div className="hero-stats">
          <div className="hstat"><div className="n">۳۸</div><div className="l">استاد متخصص</div></div>
          <div className="hstat"><div className="n">۱۲+</div><div className="l">حوزه تخصصی</div></div>
          <div className="hstat"><div className="n">۴.۸</div><div className="l">میانگین امتیاز</div></div>
          <div className="hstat"><div className="n">۸۰٪</div><div className="l">سابقه صنعتی</div></div>
        </div>
      </section>

      <div className="filter-bar">
        <div className="filter-inner">
          <div className="search-box">
            <span className="si">🔍</span>
            <input type="text" placeholder="جستجوی استاد..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filter-cats">
            {teacherCategories.map(cat => (
              <button key={cat.id} className={`fcat ${activeCat === cat.id ? 'active' : ''}`} onClick={() => setActiveCat(cat.id)}>{cat.label}</button>
            ))}
          </div>
          <span className="res-count"><strong>{toPersian(filtered.length)}</strong> استاد</span>
        </div>
      </div>

      {/* Featured */}
      <div className="featured-wrap">
        <span className="section-tag">استاد برگزیده</span>
        <h2 className="section-title">استاد ماه</h2>
        <p className="section-sub">انتخاب شده بر اساس رأی دانشجویان و ارزیابی کیفیت آموزشی</p>

        <div className="featured-card">
          <div className="fc-left">
            <div className="fc-avatar">{featured.initials}</div>
            <h3>{featured.name}</h3>
            <div className="role">{featured.role}</div>
            <span className="fc-exp-badge">⭐ {featured.exp} سابقه صنعتی</span>
          </div>
          <div className="fc-right">
            <p className="fc-quote">"{featured.quote}"</p>
            <p className="fc-bio">{featured.bio}</p>
            <div className="fc-tags">
              {featured.tags.map(t => <span className="ftag" key={t}>{t}</span>)}
            </div>
            <div className="fc-stats">
              <div className="fc-stat"><div className="n">{featured.students}</div><div className="l">دانشجو</div></div>
              <div className="fc-stat"><div className="n">{featured.score}</div><div className="l">امتیاز</div></div>
              <div className="fc-stat"><div className="n">{featured.courses}</div><div className="l">دوره فعال</div></div>
            </div>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid-wrap">
        <div className="grid-header">
          <h2>همه اساتید</h2>
          <div className="view-toggle">
            <button className={`vbtn ${viewMode === 'grid' ? 'active' : ''}`} onClick={() => setViewMode('grid')} title="نمای شبکه">⊞</button>
            <button className={`vbtn ${viewMode === 'list' ? 'active' : ''}`} onClick={() => setViewMode('list')} title="نمای لیست">☰</button>
          </div>
        </div>

        <div className={`teachers-grid ${viewMode === 'list' ? 'list-view' : ''}`}>
          {filtered.map(t => (
            <div className="teacher-card" key={t.id} onClick={() => setModalTeacher(t)}>
              <div className="tc-top">
                <span className={`tc-field-tag ${t.tagType}`}>{teacherCategories.find(c => c.id === t.cat)?.label || t.cat}</span>
                <div className="tc-avatar">{t.initials}</div>
                <h3>{t.name}</h3>
                <div className="role">{t.role}</div>
                <div className="tc-stars">
                  <span className="stars">{'★'.repeat(t.starRating)}{'☆'.repeat(5 - t.starRating)}</span>
                  <span className="score">{t.score}</span>
                </div>
              </div>
              <div className="tc-body">
                <p className="tc-bio">{t.shortBio}</p>
                <div className="tc-tags">
                  {t.tags.slice(0, 3).map(tag => <span className="tc-tag" key={tag}>{tag}</span>)}
                </div>
                <div className="tc-footer">
                  <div className="tc-exp"><strong>{t.exp.split(' ')[0]}</strong> سال سابقه</div>
                  <button className="profile-btn">پروفایل</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Join Banner */}
      <div className="join-banner">
        <div className="jb-text">
          <h2>می‌خواهی یکی از اساتید ما باشی؟</h2>
          <p>اگر متخصص حوزه‌ای هستی و علاقه به آموزش داری، فرصت همکاری با بهترین مدرسه مهارتی کشور را از دست نده.</p>
        </div>
        <a href="#" className="jb-btn">ارسال رزومه ←</a>
      </div>

      <section className="cta">
        <h2>با بهترین اساتید یاد بگیر</h2>
        <p>همین الان رشته مورد علاقه‌ات را انتخاب کن و از مشاوره رایگان بهره‌مند شو.</p>
        <Link to="/courses" className="btn-dark">مشاهده رشته‌ها</Link>
        <Link to="/register" className="btn-outline-dark">مشاوره رایگان</Link>
      </section>

      {/* Modal */}
      {modalTeacher && (
        <div className="modal-overlay" onClick={() => setModalTeacher(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setModalTeacher(null)}>✕</button>
            <div className="modal-top">
              <div className="modal-avatar">{modalTeacher.initials}</div>
              <h2>{modalTeacher.name}</h2>
              <div className="role">{modalTeacher.role}</div>
            </div>
            <div className="modal-body">
              <div className="modal-stats">
                <div className="mstat"><div className="n">{modalTeacher.exp}</div><div className="l">سابقه</div></div>
                <div className="mstat"><div className="n">{modalTeacher.students}</div><div className="l">دانشجو</div></div>
                <div className="mstat"><div className="n">{modalTeacher.score}</div><div className="l">امتیاز</div></div>
              </div>
              <div className="modal-section">
                <h4>🎓 تخصص</h4>
                <p>{modalTeacher.field}</p>
              </div>
              <div className="modal-section">
                <h4>👤 بیوگرافی</h4>
                <p>{modalTeacher.bio}</p>
              </div>
              <div className="modal-section">
                <h4>🛠 مهارت‌ها</h4>
                <div className="modal-tags">
                  {modalTeacher.tags.map(t => <span className="modal-tag" key={t}>{t}</span>)}
                </div>
              </div>
              <div className="modal-section">
                <h4>📚 دوره‌های تدریس</h4>
                <div className="modal-courses">
                  {modalTeacher.courseList.map(c => <div className="modal-course" key={c}>{c}</div>)}
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <Link to="/register" className="mbtn-primary" style={{ textDecoration: 'none', display: 'block', textAlign: 'center' }}>ثبت‌نام در دوره</Link>
              <button className="mbtn-outline" onClick={() => setModalTeacher(null)}>بستن</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .featured-wrap { padding: 56px 5% 0; }
        .featured-card { background: white; border-radius: 20px; border: 1px solid var(--light-gray); overflow: hidden; display: grid; grid-template-columns: 320px 1fr; box-shadow: 0 8px 40px rgba(11,31,58,0.08); margin-bottom: 56px; }
        .fc-left { background: linear-gradient(160deg, var(--navy) 0%, #1a3a6b 100%); padding: 48px 36px; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden; }
        .fc-left::before { content: ''; position: absolute; top: -60px; right: -60px; width: 200px; height: 200px; border-radius: 50%; background: rgba(212,160,23,0.08); }
        .fc-avatar { width: 130px; height: 130px; border-radius: 50%; border: 4px solid var(--gold); margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 42px; font-weight: 900; color: var(--navy); background: linear-gradient(135deg, var(--gold), var(--gold2)); position: relative; z-index: 1; box-shadow: 0 8px 32px rgba(212,160,23,0.4); }
        .fc-left h3 { color: white; font-size: 1.2rem; font-weight: 800; margin-bottom: 6px; position: relative; z-index: 1; }
        .fc-left .role { color: var(--gold); font-size: 13px; font-weight: 500; margin-bottom: 16px; position: relative; z-index: 1; }
        .fc-exp-badge { background: rgba(212,160,23,0.15); border: 1px solid rgba(212,160,23,0.3); color: var(--gold); font-size: 11px; padding: 5px 14px; border-radius: 20px; position: relative; z-index: 1; }
        .fc-right { padding: 40px 44px; }
        .fc-right .quote { font-size: 1.05rem; color: var(--navy); font-weight: 500; line-height: 1.8; border-right: 4px solid var(--gold); padding-right: 20px; margin-bottom: 28px; font-style: italic; }
        .fc-bio { color: var(--gray); font-size: 14px; line-height: 1.85; margin-bottom: 28px; }
        .fc-tags { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 28px; }
        .ftag { background: var(--light); border: 1px solid var(--light-gray); color: var(--navy); font-size: 12px; padding: 5px 14px; border-radius: 20px; font-weight: 500; }
        .fc-stats { display: flex; gap: 32px; }
        .fc-stat .n { font-size: 1.5rem; font-weight: 900; color: var(--navy); }
        .fc-stat .l { font-size: 11px; color: var(--gray); margin-top: 2px; }
        .grid-wrap { padding: 0 5% 80px; }
        .grid-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 28px; }
        .grid-header h2 { font-size: 1.1rem; font-weight: 800; color: var(--navy); }
        .view-toggle { display: flex; gap: 6px; }
        .vbtn { width: 34px; height: 34px; border: 1.5px solid var(--light-gray); border-radius: 6px; background: var(--light); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 14px; transition: all 0.2s; }
        .vbtn.active { background: var(--navy); border-color: var(--navy); color: white; }
        .teachers-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 22px; }
        .teachers-grid.list-view { grid-template-columns: 1fr; }
        .teacher-card { background: white; border-radius: 14px; border: 1px solid var(--light-gray); overflow: hidden; transition: all 0.3s; cursor: pointer; }
        .teacher-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px rgba(11,31,58,0.12); }
        .tc-top { background: linear-gradient(135deg, var(--navy), var(--navy2)); padding: 32px 22px 24px; text-align: center; position: relative; }
        .tc-field-tag { position: absolute; top: 14px; right: 14px; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 12px; }
        .tag-it { background: rgba(99,102,241,0.25); color: #a5b4fc; }
        .tag-eng { background: rgba(234,88,12,0.25); color: #fdba74; }
        .tag-design { background: rgba(168,85,247,0.25); color: #d8b4fe; }
        .tag-biz { background: rgba(16,185,129,0.25); color: #6ee7b7; }
        .tag-health { background: rgba(239,68,68,0.25); color: #fca5a5; }
        .tag-agri { background: rgba(34,197,94,0.25); color: #86efac; }
        .tc-avatar { width: 88px; height: 88px; border-radius: 50%; border: 3px solid var(--gold); margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-size: 28px; font-weight: 800; color: var(--navy); background: linear-gradient(135deg, var(--gold), var(--gold2)); box-shadow: 0 4px 20px rgba(212,160,23,0.35); }
        .tc-top h3 { color: white; font-size: 15px; font-weight: 700; margin-bottom: 5px; }
        .tc-top .role { color: var(--gold); font-size: 12px; font-weight: 500; }
        .tc-stars { margin-top: 10px; display: flex; justify-content: center; align-items: center; gap: 4px; }
        .tc-stars .stars { color: var(--gold); font-size: 13px; }
        .tc-stars .score { color: rgba(255,255,255,0.6); font-size: 11px; margin-right: 4px; }
        .tc-body { padding: 20px 22px; }
        .tc-bio { color: var(--gray); font-size: 12px; line-height: 1.75; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
        .tc-tags { display: flex; gap: 6px; flex-wrap: wrap; margin-bottom: 16px; }
        .tc-tag { background: var(--light); border: 1px solid var(--light-gray); color: var(--gray); font-size: 10px; padding: 3px 10px; border-radius: 12px; }
        .tc-footer { display: flex; align-items: center; justify-content: space-between; padding-top: 14px; border-top: 1px solid var(--light-gray); }
        .tc-exp { font-size: 11px; color: var(--gray); }
        .tc-exp strong { color: var(--navy); font-size: 13px; }
        .profile-btn { background: var(--navy); color: white; border: none; padding: 8px 16px; border-radius: 7px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: 'Vazirmatn', sans-serif; transition: all 0.2s; }
        .profile-btn:hover { background: var(--gold); color: var(--navy); }
        .teachers-grid.list-view .teacher-card { display: flex; align-items: center; }
        .teachers-grid.list-view .tc-top { width: 200px; flex-shrink: 0; padding: 24px 20px; border-radius: 0; }
        .teachers-grid.list-view .tc-body { flex: 1; display: flex; align-items: center; gap: 24px; flex-wrap: wrap; }
        .teachers-grid.list-view .tc-bio { flex: 1; min-width: 200px; margin-bottom: 0; }
        .teachers-grid.list-view .tc-tags { margin-bottom: 0; }
        .teachers-grid.list-view .tc-footer { border-top: none; padding-top: 0; }
        .modal-overlay { position: fixed; inset: 0; background: rgba(7,15,30,0.75); z-index: 200; display: flex; align-items: center; justify-content: center; padding: 20px; }
        .modal { background: white; border-radius: 20px; width: 100%; max-width: 680px; max-height: 90vh; overflow-y: auto; position: relative; }
        .modal-close { position: absolute; top: 18px; left: 18px; width: 36px; height: 36px; border-radius: 50%; background: var(--light); border: 1px solid var(--light-gray); cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 18px; z-index: 10; transition: background 0.2s; }
        .modal-close:hover { background: var(--light-gray); }
        .modal-top { background: linear-gradient(135deg, var(--navy), #1a3a6b); padding: 40px 36px; text-align: center; position: relative; overflow: hidden; border-radius: 20px 20px 0 0; }
        .modal-top::before { content: ''; position: absolute; top: -50px; left: -50px; width: 180px; height: 180px; border-radius: 50%; background: rgba(212,160,23,0.08); }
        .modal-avatar { width: 110px; height: 110px; border-radius: 50%; border: 4px solid var(--gold); margin: 0 auto 18px; display: flex; align-items: center; justify-content: center; font-size: 36px; font-weight: 900; color: var(--navy); background: linear-gradient(135deg, var(--gold), var(--gold2)); position: relative; z-index: 1; }
        .modal-top h2 { color: white; font-size: 1.3rem; font-weight: 800; margin-bottom: 6px; position: relative; z-index: 1; }
        .modal-top .role { color: var(--gold); font-size: 13px; position: relative; z-index: 1; }
        .modal-body { padding: 36px; }
        .modal-section { margin-bottom: 24px; }
        .modal-section h4 { font-size: 13px; font-weight: 700; color: var(--navy); margin-bottom: 10px; display: flex; align-items: center; gap: 6px; }
        .modal-section p { color: var(--gray); font-size: 13px; line-height: 1.85; }
        .modal-stats { display: grid; grid-template-columns: repeat(3, 1fr); gap: 14px; margin-bottom: 24px; }
        .mstat { background: var(--light); border-radius: 10px; padding: 14px; text-align: center; }
        .mstat .n { font-size: 1.4rem; font-weight: 900; color: var(--navy); }
        .mstat .l { font-size: 11px; color: var(--gray); margin-top: 3px; }
        .modal-tags { display: flex; gap: 7px; flex-wrap: wrap; }
        .modal-tag { background: var(--light); border: 1px solid var(--light-gray); color: var(--navy); font-size: 12px; padding: 5px 14px; border-radius: 20px; }
        .modal-courses { display: flex; flex-direction: column; gap: 8px; }
        .modal-course { background: var(--light); border-radius: 8px; padding: 10px 14px; font-size: 13px; color: var(--navy); display: flex; align-items: center; gap: 8px; }
        .modal-course::before { content: '📚'; font-size: 14px; }
        .modal-footer { padding: 0 36px 36px; display: flex; gap: 12px; }
        .mbtn-primary { flex: 1; background: var(--navy); color: white; border: none; padding: 13px; border-radius: 9px; font-family: 'Vazirmatn', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.2s; }
        .mbtn-primary:hover { background: var(--gold); color: var(--navy); }
        .mbtn-outline { flex: 1; background: transparent; color: var(--navy); border: 1.5px solid var(--light-gray); padding: 13px; border-radius: 9px; font-family: 'Vazirmatn', sans-serif; font-size: 14px; font-weight: 600; cursor: pointer; transition: all 0.2s; }
        .mbtn-outline:hover { border-color: var(--navy); }
        .join-banner { background: linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%); border-radius: 16px; padding: 40px; display: flex; align-items: center; justify-content: space-between; gap: 24px; margin: 0 5% 56px; position: relative; overflow: hidden; }
        .join-banner::after { content: '🎓'; position: absolute; left: 40px; top: 50%; transform: translateY(-50%); font-size: 80px; opacity: 0.07; }
        .jb-text h2 { color: white; font-size: 1.3rem; font-weight: 800; margin-bottom: 8px; }
        .jb-text p { color: rgba(255,255,255,0.6); font-size: 13px; line-height: 1.7; max-width: 480px; }
        .jb-btn { background: var(--gold); color: var(--navy); padding: 13px 28px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 700; white-space: nowrap; transition: background 0.2s; flex-shrink: 0; }
        .jb-btn:hover { background: var(--gold2); }
        @media (max-width: 900px) {
          .featured-card { grid-template-columns: 1fr; }
          .fc-left { padding: 36px 24px; }
          .join-banner { flex-direction: column; }
          .teachers-grid.list-view .teacher-card { flex-direction: column; }
          .teachers-grid.list-view .tc-top { width: 100%; }
        }
      `}</style>
    </div>
  )
}
