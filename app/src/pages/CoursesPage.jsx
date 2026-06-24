import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { courses, courseCategories, categoryInfo, comparisonData } from '../data/courses'

function toPersian(n) {
  return n.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])
}

export default function CoursesPage() {
  const [search, setSearch] = useState('')
  const [activeCat, setActiveCat] = useState('all')

  const grouped = useMemo(() => {
    const cats = ['it', 'eng', 'design', 'biz', 'health', 'agri']
    return cats.map(cat => ({
      cat,
      ...categoryInfo[cat],
      courses: courses.filter(c => c.cat === cat),
    }))
  }, [])

  const visibleCategories = useMemo(() => {
    return grouped
      .filter(g => activeCat === 'all' || g.cat === activeCat)
      .map(g => ({
        ...g,
        courses: g.courses.filter(c => {
          if (!search) return true
          const q = search.toLowerCase()
          return c.name.toLowerCase().includes(q) ||
            c.desc.toLowerCase().includes(q) ||
            c.tags.some(t => t.toLowerCase().includes(q))
        }),
      }))
      .filter(g => g.courses.length > 0)
  }, [grouped, activeCat, search])

  const totalVisible = visibleCategories.reduce((sum, g) => sum + g.courses.length, 0)

  return (
    <div className="courses-page">
      <section className="page-hero">
        <div className="breadcrumb"><Link to="/">خانه</Link><i>›</i><span>رشته‌ها</span></div>
        <h1>رشته‌های <em>تخصصی</em> ما</h1>
        <p>۴۵ رشته در ۶ حوزه کلیدی — همه طراحی‌شده بر اساس نیاز واقعی بازار کار ایران و استانداردهای بین‌المللی.</p>
        <div className="hero-stats">
          <div className="hstat"><div className="n">۴۵+</div><div className="l">رشته تخصصی</div></div>
          <div className="hstat"><div className="n">۶</div><div className="l">حوزه اصلی</div></div>
          <div className="hstat"><div className="n">۹۲٪</div><div className="l">نرخ اشتغال</div></div>
          <div className="hstat"><div className="n">۲ — ۴</div><div className="l">ترم مدت دوره</div></div>
        </div>
      </section>

      <div className="filter-bar">
        <div className="filter-inner">
          <div className="search-box">
            <span className="si">🔍</span>
            <input type="text" placeholder="جستجوی رشته..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filter-cats">
            {courseCategories.map(cat => (
              <button key={cat.id} className={`fcat ${activeCat === cat.id ? 'active' : ''}`}
                onClick={() => setActiveCat(cat.id)}>{cat.label}</button>
            ))}
          </div>
          <span className="res-count"><strong>{toPersian(totalVisible)}</strong> رشته</span>
        </div>
      </div>

      <div className="main-wrap">
        {activeCat === 'all' && (
          <div className="featured-banner">
            <div className="fb-text">
              <h2>🌟 دوره‌های پرطرفدار ترم جاری</h2>
              <p>رشته‌های برنامه‌نویسی، طراحی UX/UI و اتوماسیون صنعتی بیشترین تقاضا را دارند. ظرفیت محدود — همین الان ثبت‌نام کن!</p>
            </div>
            <Link to="/register" className="fb-btn">مشاوره رایگان ←</Link>
          </div>
        )}

        {visibleCategories.map(g => (
          <div className="cat-section" key={g.cat}>
            <div className="cat-header">
              <div className="cat-icon-big" style={{ background: g.bg }}>{categoryInfo[g.cat].icon || '📚'}</div>
              <div className="cat-header-text">
                <h2>{g.title}</h2>
                <p>{g.desc}</p>
              </div>
              <span className="cat-count">{toPersian(g.courses.length)} رشته</span>
            </div>
            <div className="courses-grid">
              {g.courses.map(c => (
                <div className="course-card" key={c.id}>
                  <div className="card-top">
                    {c.badge && <span className={`card-badge badge-${c.badge}`}>{c.badgeText}</span>}
                    <span className="card-emoji">{c.emoji}</span>
                    <h3>{c.name}</h3>
                    <p>{c.desc}</p>
                  </div>
                  <div className="card-body">
                    <div className="card-meta">
                      <span className="meta-item"><span className="mi">📅</span> {c.terms}</span>
                      <span className="meta-item"><span className="mi">🕐</span> {c.hours}</span>
                      <span className="meta-item"><span className="mi">👥</span> {c.capacity}</span>
                    </div>
                    <div className="card-tags">
                      {c.tags.map(t => <span className="ctag" key={t}>{t}</span>)}
                    </div>
                  </div>
                  <div className="card-footer">
                    <div className="price">اقساطی <span>{c.price}</span></div>
                    <Link to="/register" className="enroll-btn">ثبت‌نام</Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}

        {activeCat === 'all' && (
          <div className="compare-section">
            <h2>📋 مقایسه سریع دوره‌ها</h2>
            <p>مقایسه مهم‌ترین رشته‌ها بر اساس مدت، ظرفیت و نرخ اشتغال</p>
            <table>
              <thead>
                <tr>
                  <th>رشته</th><th>مدت دوره</th><th>ظرفیت</th><th>نرخ اشتغال</th><th>آنلاین</th><th>بورسیه</th>
                </tr>
              </thead>
              <tbody>
                {comparisonData.map((r, i) => (
                  <tr key={i}>
                    <td>{r.name}</td><td>{r.duration}</td><td>{r.capacity}</td><td>{r.employment}</td>
                    <td><span className={r.online ? 'check' : 'cross'}>{r.online ? '✔' : '✗'}</span></td>
                    <td><span className={r.scholarship ? 'check' : 'cross'}>{r.scholarship ? '✔' : '✗'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <section className="cta">
        <h2>هنوز مطمئن نیستی کدوم رشته مناسبته؟</h2>
        <p>مشاوران ما رایگان کمکت می‌کنند بهترین مسیر رو پیدا کنی.</p>
        <Link to="/register" className="btn-dark">مشاوره رایگان</Link>
        <Link to="/contact" className="btn-outline-dark">تماس با ما</Link>
      </section>

      <style>{`
        .main-wrap { padding: 48px 5% 80px; }
        .cat-section { margin-bottom: 64px; }
        .cat-header { display: flex; align-items: center; gap: 16px; margin-bottom: 28px; padding-bottom: 16px; border-bottom: 2px solid var(--light-gray); }
        .cat-icon-big { width: 52px; height: 52px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 24px; flex-shrink: 0; }
        .cat-header-text h2 { font-size: 1.2rem; font-weight: 800; color: var(--navy); }
        .cat-header-text p { font-size: 13px; color: var(--gray); margin-top: 3px; }
        .cat-count { margin-right: auto; background: var(--gold); color: var(--navy); font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 20px; }
        .courses-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px; }
        .course-card { background: white; border-radius: 14px; border: 1px solid var(--light-gray); overflow: hidden; transition: all 0.3s; display: flex; flex-direction: column; }
        .course-card:hover { transform: translateY(-5px); box-shadow: 0 20px 48px rgba(11,31,58,0.12); }
        .card-top { padding: 24px 22px 18px; border-bottom: 1px solid var(--light-gray); position: relative; }
        .card-badge { position: absolute; top: 16px; left: 16px; font-size: 10px; font-weight: 700; padding: 4px 10px; border-radius: 12px; }
        .card-emoji { font-size: 2rem; margin-bottom: 14px; display: block; }
        .card-top h3 { font-size: 15px; font-weight: 700; color: var(--navy); margin-bottom: 8px; line-height: 1.4; }
        .card-top p { font-size: 12px; color: var(--gray); line-height: 1.7; }
        .card-body { padding: 16px 22px; display: flex; flex-direction: column; gap: 10px; flex: 1; }
        .card-meta { display: flex; gap: 16px; flex-wrap: wrap; }
        .meta-item { display: flex; align-items: center; gap: 5px; font-size: 12px; color: var(--gray); }
        .meta-item .mi { font-size: 14px; }
        .card-tags { display: flex; gap: 6px; flex-wrap: wrap; }
        .ctag { background: var(--light); border: 1px solid var(--light-gray); color: var(--gray); font-size: 11px; padding: 3px 10px; border-radius: 12px; }
        .card-footer { padding: 14px 22px; border-top: 1px solid var(--light-gray); display: flex; align-items: center; justify-content: space-between; background: #fafaf8; }
        .card-footer .price { font-size: 13px; font-weight: 700; color: var(--navy); }
        .card-footer .price span { font-size: 11px; color: var(--gray); font-weight: 400; display: block; }
        .enroll-btn { background: var(--navy); color: white; border: none; padding: 9px 18px; border-radius: 8px; font-size: 12px; font-weight: 700; cursor: pointer; font-family: 'Vazirmatn', sans-serif; transition: all 0.2s; text-decoration: none; display: inline-block; }
        .enroll-btn:hover { background: var(--gold); color: var(--navy); }
        .featured-banner { background: linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%); border-radius: 16px; padding: 40px; display: flex; align-items: center; justify-content: space-between; gap: 24px; margin-bottom: 48px; position: relative; overflow: hidden; }
        .featured-banner::before { content: ''; position: absolute; top: -60px; left: -60px; width: 250px; height: 250px; border-radius: 50%; background: rgba(212,160,23,0.08); }
        .fb-text h2 { color: white; font-size: 1.4rem; font-weight: 800; margin-bottom: 8px; }
        .fb-text p { color: rgba(255,255,255,0.6); font-size: 14px; line-height: 1.7; max-width: 460px; }
        .fb-btn { background: var(--gold); color: var(--navy); padding: 13px 28px; border-radius: 8px; text-decoration: none; font-size: 14px; font-weight: 700; white-space: nowrap; transition: background 0.2s; }
        .fb-btn:hover { background: var(--gold2); }
        .compare-section { background: white; border-radius: 16px; padding: 40px; margin-bottom: 64px; border: 1px solid var(--light-gray); }
        .compare-section h2 { font-size: 1.2rem; font-weight: 800; margin-bottom: 6px; }
        .compare-section p { color: var(--gray); font-size: 13px; margin-bottom: 28px; }
        table { width: 100%; border-collapse: collapse; }
        th { background: var(--navy); color: white; padding: 14px 18px; text-align: right; font-size: 13px; font-weight: 600; }
        th:first-child { border-radius: 0 8px 0 0; }
        th:last-child { border-radius: 8px 0 0 0; }
        td { padding: 13px 18px; font-size: 13px; border-bottom: 1px solid var(--light-gray); color: var(--gray); }
        td:first-child { font-weight: 600; color: var(--navy); }
        tr:last-child td { border-bottom: none; }
        tr:nth-child(even) td { background: #fafaf8; }
        .check { color: #15803d; font-size: 16px; }
        .cross { color: #dc2626; font-size: 16px; }
        @media (max-width: 768px) { .featured-banner { flex-direction: column; } }
      `}</style>
    </div>
  )
}
