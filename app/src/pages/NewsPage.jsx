import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { newsCategories, categoryLabels, featuredNews, gridNews, listNews } from '../data/news'

function toPersian(n) {
  return n.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d])
}

export default function NewsPage() {
  const [activeCat, setActiveCat] = useState('all')
  const [search, setSearch] = useState('')

  const allNews = useMemo(() => [...gridNews, ...listNews], [])

  const filtered = useMemo(() => {
    return allNews.filter(n => {
      const catMatch = activeCat === 'all' || n.cat === activeCat
      const searchMatch = !search || n.title.includes(search) || n.excerpt.includes(search)
      return catMatch && searchMatch
    })
  }, [allNews, activeCat, search])

  const visibleGrid = gridNews.filter(n => filtered.some(f => f.id === n.id))
  const visibleList = listNews.filter(n => filtered.some(f => f.id === n.id))

  return (
    <div className="news-page">
      <section className="page-hero" style={{ padding: '80px 5% 70px' }}>
        <div className="breadcrumb"><Link to="/">خانه</Link><i>›</i><span>اخبار و رویدادها</span></div>
        <h1>اخبار و <em>رویدادهای</em> مدرسه</h1>
        <p>آخرین اطلاعیه‌ها، دستاوردها، رویدادها و اخبار دانشجویی مدرسه عالی مهارتی ایران را اینجا دنبال کنید.</p>
      </section>

      <div className="filter-bar">
        <div className="filter-inner">
          <div className="search-box">
            <span className="si">🔍</span>
            <input type="text" placeholder="جستجو در اخبار..." value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <div className="filter-cats">
            <button className={`fcat ${activeCat === 'all' ? 'active' : ''}`} onClick={() => setActiveCat('all')}>همه</button>
            {newsCategories.map(cat => (
              <button key={cat} className={`fcat ${activeCat === cat ? 'active' : ''}`} onClick={() => setActiveCat(cat)}>
                {categoryLabels[cat]}
              </button>
            ))}
          </div>
          <span className="res-count"><strong>{toPersian(filtered.length)}</strong> خبر</span>
        </div>
      </div>

      <div className="main-layout">
        <div className="content-col">
          {/* Featured */}
          {activeCat === 'all' && !search && (
            <div className="featured-news">
              <div className="sec-label"><span>خبر ویژه</span></div>
              <div className="featured-card">
                <div className="fc-img">
                  <div className="fc-img-inner">
                    <span className="fc-img-icon">{featuredNews.icon}</span>
                    <span className="fc-img-tag">خبر ویژه</span>
                  </div>
                </div>
                <div className="fc-body">
                  <div className="fc-meta">
                    <span className={`cat-badge cat-${featuredNews.cat}`}>{categoryLabels[featuredNews.cat]}</span>
                    <span className="fc-date">{featuredNews.date}</span>
                  </div>
                  <h2>{featuredNews.title}</h2>
                  <p>{featuredNews.lead}</p>
                  <div className="fc-footer">
                    <a className="read-more">ادامه مطلب ←</a>
                    <div className="fc-author">
                      <div className="author-av">{featuredNews.author.slice(0, 2)}</div>
                      <span className="author-name">{featuredNews.dept}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Grid News */}
          {visibleGrid.length > 0 && (
            <>
              <div className="sec-label"><span>آخرین اخبار</span></div>
              <div className="news-grid">
                {visibleGrid.map(n => (
                  <div className="news-card" key={n.id}>
                    <div className="nc-img" style={{ background: n.bg }}><span className="nc-icon">{n.icon}</span></div>
                    <div className="nc-body">
                      <div className="nc-meta"><span className={`cat-badge cat-${n.cat}`}>{categoryLabels[n.cat]}</span></div>
                      <h3>{n.title}</h3>
                      <p>{n.excerpt}</p>
                      <div className="nc-footer"><span className="nc-date">{n.date}</span><span className="nc-read">ادامه ←</span></div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          {/* List News */}
          {visibleList.length > 0 && (
            <>
              <div className="sec-label" style={{ marginTop: 32 }}><span>اخبار بیشتر</span></div>
              <div className="news-list">
                {visibleList.map(n => (
                  <div className="list-card" key={n.id}>
                    <div className="lc-icon">{n.icon}</div>
                    <div className="lc-body">
                      <div className="lc-meta"><span className={`cat-badge cat-${n.cat}`}>{categoryLabels[n.cat]}</span></div>
                      <h3>{n.title}</h3>
                      <p>{n.excerpt}</p>
                      <span className="lc-date">{n.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}

          <div className="pagination">
            <button className="pag-btn arrow">›</button>
            <button className="pag-btn active">۱</button>
            <button className="pag-btn">۲</button>
            <button className="pag-btn">۳</button>
            <button className="pag-btn arrow">‹</button>
          </div>
        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="breaking-box">
            <div className="breaking-header">
              <span style={{ fontSize: 14 }}>🔴</span>
              <span className="bh-label">اخبار فوری</span>
            </div>
            <div className="ticker-wrap">
              <div className="ticker">
                <div className="ticker-item">📢 ثبت‌نام ترم مهر از اول تیر آغاز می‌شود</div>
                <div className="ticker-item">🏆 کسب رتبه اول ملی برنامه‌نویسی توسط دانشجوی ما</div>
                <div className="ticker-item">🎓 جشن فارغ‌التحصیلی ۱۸۰ دانشجو برگزار شد</div>
                <div className="ticker-item">💰 اعلام بورسیه ۱۰۰٪ برای ۲۰ دانشجو</div>
              </div>
            </div>
          </div>

          <div className="side-box">
            <div className="side-header"><span>📂 دسته‌بندی‌ها</span></div>
            <div className="side-body">
              <div className="cat-list">
                <div className="cat-item" onClick={() => setActiveCat('all')}>
                  <span className="ci-left">📰 همه اخبار</span><span className="ci-count">{toPersian(allNews.length)}</span>
                </div>
                {newsCategories.map(cat => (
                  <div className="cat-item" key={cat} onClick={() => setActiveCat(cat)}>
                    <span className="ci-left">{categoryLabels[cat]}</span>
                    <span className="ci-count">{toPersian(allNews.filter(n => n.cat === cat).length)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="side-box">
            <div className="side-header"><span>🔥 پربازدیدترین‌ها</span></div>
            <div className="side-body">
              <div className="popular-list">
                {[
                  { num: '۱', title: 'قرارداد با ۵۰ شرکت برتر کشور', views: '۴.۲ هزار بازدید' },
                  { num: '۲', title: 'مقام اول ملی دانشجوی برنامه‌نویسی', views: '۳.۸ هزار بازدید' },
                  { num: '۳', title: 'افتتاح آزمایشگاه هوش مصنوعی', views: '۲.۹ هزار بازدید' },
                  { num: '۴', title: 'بورسیه ۱۰۰٪ برای ۲۰ دانشجو', views: '۲.۵ هزار بازدید' },
                  { num: '۵', title: 'رشته جدید انیمیشن از مهر ۱۴۰۴', views: '۲.۱ هزار بازدید' },
                ].map((p, i) => (
                  <div className="pop-item" key={i}>
                    <div className="pop-num">{p.num}</div>
                    <div className="pop-text"><h5>{p.title}</h5><span>{p.views}</span></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="newsletter-box">
            <h4>📬 خبرنامه مدرسه</h4>
            <p>ایمیلت را وارد کن تا از آخرین اخبار، رویدادها و فرصت‌های تحصیلی مطلع شوی.</p>
            <input className="nl-input" type="email" placeholder="ایمیل شما..." dir="ltr" />
            <button className="nl-btn" onClick={e => { e.target.textContent = 'عضو شدید ✓'; e.target.style.background = '#15803d'; e.target.style.color = 'white' }}>عضویت در خبرنامه</button>
          </div>

          <div className="side-box">
            <div className="side-header"><span>🏷 برچسب‌ها</span></div>
            <div className="side-body">
              <div className="tags-cloud">
                {['ثبت‌نام', 'بورسیه', 'فارغ‌التحصیلی', 'رویداد', 'هوش مصنوعی', 'برنامه‌نویسی', 'کارآموزی', 'اشتغال', 'مسابقه', 'وبینار', 'طراحی', 'مهارت'].map(tag => (
                  <span className="tag-pill" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>

      <section className="cta">
        <h2>از آخرین اخبار مدرسه مطلع بمان</h2>
        <p>در خبرنامه ما عضو شو یا برای شروع یادگیری همین الان اقدام کن.</p>
        <Link to="/register" className="btn-dark">ثبت‌نام در دوره‌ها</Link>
        <Link to="/contact" className="btn-outline-dark">تماس با ما</Link>
      </section>

      <style>{`
        .main-layout { display: grid; grid-template-columns: 1fr 320px; gap: 40px; padding: 48px 5% 80px; align-items: start; }
        .featured-news { margin-bottom: 40px; }
        .sec-label { display: flex; align-items: center; gap: 10px; margin-bottom: 22px; }
        .sec-label span { color: var(--gold); font-size: 12px; font-weight: 700; letter-spacing: 2px; }
        .sec-label::after { content: ''; flex: 1; height: 1px; background: var(--light-gray); }
        .featured-card { background: white; border-radius: 18px; overflow: hidden; border: 1px solid var(--light-gray); box-shadow: 0 8px 40px rgba(11,31,58,0.08); cursor: pointer; transition: all 0.3s; display: grid; grid-template-columns: 1fr 1fr; }
        .featured-card:hover { box-shadow: 0 20px 60px rgba(11,31,58,0.14); transform: translateY(-2px); }
        .fc-img { background: linear-gradient(135deg, var(--navy) 0%, #1a3a6b 100%); display: flex; align-items: center; justify-content: center; min-height: 280px; position: relative; overflow: hidden; }
        .fc-img::before { content: ''; position: absolute; inset: 0; background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none'%3E%3Cg fill='%23D4A017' fill-opacity='0.06'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E"); }
        .fc-img-inner { position: relative; z-index: 1; text-align: center; padding: 32px; }
        .fc-img-icon { font-size: 4.5rem; margin-bottom: 16px; display: block; }
        .fc-img-tag { background: var(--gold); color: var(--navy); font-size: 11px; font-weight: 700; padding: 5px 14px; border-radius: 20px; display: inline-block; }
        .fc-body { padding: 36px; }
        .fc-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 14px; flex-wrap: wrap; }
        .cat-اطلاعیه { background: #eff6ff; color: #1d4ed8; }
        .cat-رویداد { background: #fdf4ff; color: #7e22ce; }
        .cat-موفقیت { background: #f0fdf4; color: #15803d; }
        .cat-آموزشی { background: #fff7ed; color: #c2410c; }
        .cat-همکاری { background: #fef2f2; color: #dc2626; }
        .fc-date { color: var(--gray); font-size: 12px; }
        .fc-body h2 { font-size: 1.2rem; font-weight: 800; color: var(--navy); line-height: 1.45; margin-bottom: 12px; }
        .fc-body p { color: var(--gray); font-size: 13px; line-height: 1.85; margin-bottom: 20px; }
        .fc-footer { display: flex; align-items: center; justify-content: space-between; }
        .read-more { color: var(--gold); font-size: 13px; font-weight: 600; text-decoration: none; cursor: pointer; }
        .read-more:hover { color: var(--navy); }
        .fc-author { display: flex; align-items: center; gap: 8px; }
        .author-av { width: 30px; height: 30px; border-radius: 50%; background: var(--navy); display: flex; align-items: center; justify-content: center; font-size: 11px; font-weight: 700; color: var(--gold); }
        .author-name { font-size: 12px; color: var(--gray); }
        .news-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 32px; }
        .news-card { background: white; border-radius: 14px; overflow: hidden; border: 1px solid var(--light-gray); cursor: pointer; transition: all 0.3s; display: flex; flex-direction: column; }
        .news-card:hover { transform: translateY(-4px); box-shadow: 0 16px 40px rgba(11,31,58,0.1); }
        .nc-img { height: 140px; display: flex; align-items: center; justify-content: center; position: relative; overflow: hidden; flex-shrink: 0; }
        .nc-img::after { content: ''; position: absolute; inset: 0; background: linear-gradient(to bottom, transparent 40%, rgba(11,31,58,0.4)); }
        .nc-icon { font-size: 3rem; position: relative; z-index: 1; }
        .nc-body { padding: 18px 18px 14px; flex: 1; display: flex; flex-direction: column; }
        .nc-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 10px; }
        .nc-body h3 { font-size: 14px; font-weight: 700; color: var(--navy); line-height: 1.5; margin-bottom: 8px; flex: 1; }
        .nc-body p { color: var(--gray); font-size: 12px; line-height: 1.7; margin-bottom: 14px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .nc-footer { display: flex; align-items: center; justify-content: space-between; margin-top: auto; padding-top: 12px; border-top: 1px solid var(--light-gray); }
        .nc-date { font-size: 11px; color: var(--gray); }
        .nc-read { font-size: 11px; color: var(--gold); font-weight: 600; }
        .news-list { display: flex; flex-direction: column; gap: 14px; }
        .list-card { background: white; border-radius: 12px; border: 1px solid var(--light-gray); padding: 18px 20px; display: flex; gap: 16px; align-items: flex-start; cursor: pointer; transition: all 0.3s; }
        .list-card:hover { box-shadow: 0 8px 28px rgba(11,31,58,0.08); transform: translateX(-3px); }
        .lc-icon { width: 52px; height: 52px; border-radius: 10px; background: linear-gradient(135deg, var(--navy), var(--navy2)); display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
        .lc-body { flex: 1; }
        .lc-meta { display: flex; align-items: center; gap: 8px; margin-bottom: 7px; flex-wrap: wrap; }
        .lc-body h3 { font-size: 14px; font-weight: 700; color: var(--navy); line-height: 1.5; margin-bottom: 6px; }
        .lc-body p { color: var(--gray); font-size: 12px; line-height: 1.7; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
        .lc-date { font-size: 11px; color: var(--gray); margin-top: 8px; display: block; }
        .pagination { display: flex; justify-content: center; gap: 8px; margin-top: 36px; }
        .pag-btn { width: 38px; height: 38px; border-radius: 8px; border: 1.5px solid var(--light-gray); background: white; font-family: 'Vazirmatn', sans-serif; font-size: 13px; font-weight: 600; color: var(--gray); cursor: pointer; transition: all 0.2s; display: flex; align-items: center; justify-content: center; }
        .pag-btn:hover { border-color: var(--navy); color: var(--navy); }
        .pag-btn.active { background: var(--navy); color: var(--gold); border-color: var(--navy); }
        .pag-btn.arrow { font-size: 16px; }
        .sidebar { display: flex; flex-direction: column; gap: 24px; }
        .side-box { background: white; border-radius: 14px; border: 1px solid var(--light-gray); overflow: hidden; }
        .side-header { background: var(--navy); padding: 14px 20px; display: flex; align-items: center; gap: 8px; }
        .side-header span { color: white; font-size: 13px; font-weight: 700; }
        .side-body { padding: 16px 20px; }
        .breaking-box { background: white; border-radius: 14px; border: 2px solid var(--gold); overflow: hidden; }
        .breaking-header { background: var(--gold); padding: 10px 16px; display: flex; align-items: center; gap: 8px; }
        .breaking-header .bh-label { color: var(--navy); font-size: 12px; font-weight: 800; }
        .ticker-wrap { overflow: hidden; height: 36px; position: relative; }
        .ticker { display: flex; flex-direction: column; animation: tickerAnim 12s linear infinite; }
        @keyframes tickerAnim { 0% { transform: translateY(0); } 25% { transform: translateY(-36px); } 50% { transform: translateY(-72px); } 75% { transform: translateY(-108px); } 100% { transform: translateY(0); } }
        .ticker-item { height: 36px; display: flex; align-items: center; padding: 0 16px; font-size: 12px; color: var(--navy); font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .cat-list { display: flex; flex-direction: column; gap: 2px; }
        .cat-item { display: flex; align-items: center; justify-content: space-between; padding: 10px 12px; border-radius: 8px; cursor: pointer; transition: background 0.2s; font-size: 13px; }
        .cat-item:hover { background: var(--light); }
        .cat-item .ci-left { display: flex; align-items: center; gap: 8px; color: var(--navy); font-weight: 500; }
        .cat-item .ci-count { background: var(--light-gray); color: var(--gray); font-size: 11px; padding: 2px 9px; border-radius: 12px; font-weight: 600; }
        .popular-list { display: flex; flex-direction: column; gap: 14px; }
        .pop-item { display: flex; gap: 12px; align-items: flex-start; cursor: pointer; padding: 4px; border-radius: 8px; transition: background 0.2s; }
        .pop-item:hover { background: var(--light); }
        .pop-num { width: 28px; height: 28px; border-radius: 6px; background: var(--navy); color: var(--gold); font-size: 12px; font-weight: 800; display: flex; align-items: center; justify-content: center; flex-shrink: 0; margin-top: 2px; }
        .pop-text h5 { font-size: 12px; font-weight: 600; color: var(--navy); line-height: 1.5; margin-bottom: 3px; }
        .pop-text span { font-size: 11px; color: var(--gray); }
        .newsletter-box { background: linear-gradient(135deg, var(--navy), #1a3a6b); border-radius: 14px; padding: 24px; text-align: center; }
        .newsletter-box h4 { color: white; font-size: 15px; font-weight: 800; margin-bottom: 8px; }
        .newsletter-box p { color: rgba(255,255,255,0.6); font-size: 12px; line-height: 1.7; margin-bottom: 20px; }
        .nl-input { width: 100%; padding: 11px 14px; border-radius: 8px; border: none; font-family: 'Vazirmatn', sans-serif; font-size: 13px; margin-bottom: 10px; direction: rtl; outline: none; }
        .nl-btn { width: 100%; background: var(--gold); color: var(--navy); border: none; padding: 11px; border-radius: 8px; font-family: 'Vazirmatn', sans-serif; font-size: 13px; font-weight: 700; cursor: pointer; transition: background 0.2s; }
        .nl-btn:hover { background: var(--gold2); }
        .tags-cloud { display: flex; flex-wrap: wrap; gap: 8px; }
        .tag-pill { background: var(--light); border: 1px solid var(--light-gray); color: var(--gray); font-size: 12px; padding: 6px 14px; border-radius: 20px; cursor: pointer; transition: all 0.2s; }
        .tag-pill:hover { background: var(--navy); color: var(--gold); border-color: var(--navy); }
        @media (max-width: 1024px) { .main-layout { grid-template-columns: 1fr; } .sidebar { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; } }
        @media (max-width: 768px) { .news-grid { grid-template-columns: 1fr; } .featured-card { grid-template-columns: 1fr; } .sidebar { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  )
}
