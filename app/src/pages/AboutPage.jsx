import { Link } from 'react-router-dom'

export default function AboutPage() {
  const values = [
    { icon: '🎯', title: 'هدفمندی', desc: 'هر دوره با نگاه به بازار کار طراحی می‌شود. هدف ما اشتغال موفق دانش‌آموختگان است نه صرفاً صدور مدرک.' },
    { icon: '🤝', title: 'امانت‌داری', desc: 'به خانواده‌هایی که فرزندانشان را به ما می‌سپارند متعهدیم. کیفیت آموزش برای ما یک مسئولیت اخلاقی است.' },
    { icon: '🔬', title: 'نوآوری', desc: 'محتوای دوره‌ها هر سال به‌روز می‌شود. فناوری‌های نو را زودتر از رقبا وارد کلاس‌هایمان می‌کنیم.' },
    { icon: '🌍', title: 'دسترسی برابر', desc: 'آموزش باکیفیت حق همه است. تسهیلات ویژه، بورسیه و آموزش آنلاین برای این هدف طراحی شده‌اند.' },
    { icon: '💪', title: 'تاب‌آوری', desc: 'دانش‌آموختگان ما یاد می‌گیرند با چالش روبرو شوند، نه از آن فرار کنند. مهارت واقعی در سختی رشد می‌کند.' },
    { icon: '🌱', title: 'رشد مستمر', desc: 'یادگیری با فارغ‌التحصیلی تمام نمی‌شود. شبکه دانش‌آموختگان ما پشتیبانی مادام‌العمر ارائه می‌دهد.' },
  ]

  const timeline = [
    { year: '۱۳۸۲', title: 'تأسیس مدرسه', desc: 'شروع با دو رشته برق و ساختمان در یک فضای اجاره‌ای ۲۰۰ متری در تهران. ۴۰ دانشجو در اولین ترم.' },
    { year: '۱۳۸۷', title: 'اخذ مجوز رسمی', desc: 'دریافت مجوز رسمی از وزارت علوم و ارتقاء به مدرسه عالی با ۱۲ رشته تخصصی و ۴۰۰ دانشجو.' },
    { year: '۱۳۹۲', title: 'ساختمان اختصاصی', desc: 'افتتاح کمپوس اختصاصی ۳۰۰۰ متری با کارگاه‌های تخصصی، آزمایشگاه و سالن اجتماعات.' },
    { year: '۱۳۹۷', title: 'آموزش آنلاین', desc: 'راه‌اندازی پلتفرم آموزش مجازی و گسترش به استان‌های دیگر با بیش از ۲۰۰۰ دانشجو.' },
    { year: '۱۴۰۴', title: 'شعب سراسری', desc: 'گشایش شعبه‌های اصفهان، مشهد و شیراز. رسیدن به ۴۵ رشته تخصصی و ۱۲۰۰+ فارغ‌التحصیل.' },
  ]

  const stats = [
    { num: '۱۲۰۰+', lbl: 'دانش‌آموخته موفق' },
    { num: '۴۵', lbl: 'رشته تخصصی' },
    { num: '۹۲٪', lbl: 'نرخ اشتغال' },
    { num: '۲۰۰+', lbl: 'شریک صنعتی' },
  ]

  const team = [
    { initials: 'عم', name: 'دکتر علی محمدی', role: 'مدیر عامل و بنیانگذار', bio: 'دکترای مدیریت آموزشی از دانشگاه تهران. ۲۵ سال سابقه در حوزه آموزش فنی و حرفه‌ای کشور.' },
    { initials: 'فر', name: 'مهندس فاطمه رضایی', role: 'معاون آموزشی', bio: 'فوق‌لیسانس مهندسی صنایع. طراح اصلی برنامه‌های درسی مبتنی بر استانداردهای بین‌المللی.' },
    { initials: 'مح', name: 'دکتر مجید حسینی', role: 'معاون پژوهش و توسعه', bio: 'دکترای مهندسی برق. مسئول به‌روزرسانی محتوای دوره‌ها و ارتباط با صنعت و دانشگاه.' },
    { initials: 'زک', name: 'خانم زهرا کریمی', role: 'مدیر روابط صنعتی', bio: 'کارشناس ارشد مدیریت کسب‌وکار. مسئول ایجاد شبکه همکاری با بیش از ۲۰۰ شرکت طرف قرارداد.' },
  ]

  const partners = ['دانشگاه تهران', 'ایران‌خودرو', 'مپنا', 'شرکت ملی نفت', 'سازمان فنی‌وحرفه‌ای', 'فولاد مبارکه', 'وزارت علوم', 'بانک صنعت و معدن', 'صنایع دفاعی', 'ایرانسل']

  return (
    <div className="about-page">
      <section className="page-hero">
        <div className="breadcrumb">
          <Link to="/">خانه</Link>
          <i>›</i>
          <span>درباره ما</span>
        </div>
        <h1>ما چه کسانی هستیم و <em>چرا اینجاییم؟</em></h1>
        <p>مدرسه عالی مهارتی ایران با باور به اینکه مهارت، پایه‌ی پیشرفت واقعی است، بیش از دو دهه است که جوانان را برای بازار کار واقعی آماده می‌کند.</p>
      </section>

      {/* Story */}
      <section className="section" style={{ background: 'white' }}>
        <div className="story-grid">
          <div className="story-visual">
            <div className="story-img">
              <svg viewBox="0 0 400 420" xmlns="http://www.w3.org/2000/svg">
                <circle cx="200" cy="210" r="180" stroke="white" strokeWidth="1.5" strokeDasharray="10 8" fill="none"/>
                <circle cx="200" cy="210" r="120" stroke="white" strokeWidth="1" strokeDasharray="6 10" fill="none"/>
                <circle cx="200" cy="210" r="60" stroke="white" strokeWidth="1" fill="rgba(255,255,255,0.05)"/>
                <line x1="200" y1="30" x2="200" y2="390" stroke="white" strokeWidth="0.5" strokeDasharray="6 8"/>
                <line x1="20" y1="210" x2="380" y2="210" stroke="white" strokeWidth="0.5" strokeDasharray="6 8"/>
              </svg>
              <div style={{ position: 'relative', zIndex: 1, textAlign: 'center', padding: 40 }}>
                <div style={{ fontSize: '5rem', fontWeight: 900, color: 'white', opacity: 0.15, lineHeight: 1 }}>۲۰+</div>
                <div style={{ fontSize: '1.1rem', color: 'rgba(255,255,255,0.6)', fontWeight: 300 }}>سال آموزش تخصصی</div>
              </div>
            </div>
            <div className="story-badge">
              <span className="big">۱۴۰۴</span>
              <span className="sm">تأسیس ۱۳۸۲</span>
            </div>
          </div>
          <div className="story-content">
            <span className="tag">داستان ما</span>
            <h2>از یک ایده تا پیشرو آموزش مهارتی ایران</h2>
            <div className="divider-gold"></div>
            <p>مدرسه عالی مهارتی ایران در سال ۱۳۸۲ با هدف پر کردن شکاف بین آموزش آکادمیک و نیاز واقعی بازار کار تأسیس شد. بنیانگذاران ما باور داشتند که <strong>مهارت عملی، گمشده اصلی نظام آموزشی کشور است.</strong></p>
            <p>از اولین کارگاه کوچک برق در تهران تا امروز که با بیش از ۴۵ رشته تخصصی و هزاران دانش‌آموخته در سراسر کشور فعالیت می‌کنیم، مسیری طولانی طی کرده‌ایم.</p>
            <p>ما به آموزشی ایمان داریم که <strong>دست‌ها را به اندازه ذهن‌ها</strong> تربیت کند. اینجا دانشجو فقط نمی‌خواند — می‌سازد، آزمایش می‌کند و یاد می‌گیرد.</p>
            <Link to="/courses" style={{ display: 'inline-block', marginTop: 24, background: 'var(--navy)', color: 'white', padding: '13px 28px', borderRadius: 8, fontWeight: 600, fontSize: 14 }}>آشنایی با رشته‌ها ←</Link>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section values-bg">
        <div className="section-header">
          <span className="section-tag">ارزش‌های ما</span>
          <h2 className="section-title">اصولی که ما را هدایت می‌کنند</h2>
          <p className="section-sub">هر تصمیمی که در این مدرسه گرفته می‌شود، بر پایه این ارزش‌های بنیادین است.</p>
        </div>
        <div className="values-grid">
          {values.map((v, i) => (
            <div className="value-card" key={i}>
              <div className="value-icon">{v.icon}</div>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className="timeline-section">
        <div className="section-header">
          <span className="section-tag" style={{ color: 'var(--gold)' }}>تاریخچه</span>
          <h2 className="section-title">مسیر رشد ما</h2>
          <p className="section-sub">از یک اتاق کوچک تا یک موسسه ملی</p>
        </div>
        <div className="timeline">
          {timeline.map((t, i) => (
            <div className="tl-item" key={i}>
              {i % 2 === 0 ? (
                <>
                  <div className="tl-content"><h4>{t.title}</h4><p>{t.desc}</p></div>
                  <div className="tl-year"><span>{t.year}</span></div>
                  <div style={{ flex: 1 }}></div>
                </>
              ) : (
                <>
                  <div style={{ flex: 1 }}></div>
                  <div className="tl-year"><span>{t.year}</span></div>
                  <div className="tl-content"><h4>{t.title}</h4><p>{t.desc}</p></div>
                </>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <div className="stats-bar">
        <div className="stats-row">
          {stats.map((s, i) => (
            <div className="stat-item" key={i}><div className="num">{s.num}</div><div className="lbl">{s.lbl}</div></div>
          ))}
        </div>
      </div>

      {/* Team */}
      <section className="team-section">
        <div className="section-header">
          <span className="section-tag">تیم رهبری</span>
          <h2 className="section-title">مدیران و رهبران ما</h2>
          <p className="section-sub">افرادی که این مسیر را هدایت می‌کنند.</p>
        </div>
        <div className="team-grid">
          {team.map((t, i) => (
            <div className="team-card" key={i}>
              <div className="team-card-top">
                <div className="team-avatar">{t.initials}</div>
                <h4>{t.name}</h4>
                <span>{t.role}</span>
              </div>
              <div className="team-card-body">
                <p>{t.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Partners */}
      <section className="partners">
        <div className="partners-header">
          <span className="section-tag">شرکای ما</span>
          <h2 className="section-title">همکاران صنعتی و دانشگاهی</h2>
        </div>
        <div className="partners-row">
          {partners.map((p, i) => (
            <div className="partner-pill" key={i}>{p}</div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>بخشی از خانواده ما باش</h2>
        <p>آماده‌ای قدم بعدی رو برداری؟ با ما تماس بگیر و مشاوره رایگان تحصیلی بگیر.</p>
        <Link to="/register" className="btn-dark">ثبت‌نام کن</Link>
        <Link to="/contact" className="btn-dark-outline">تماس با ما</Link>
      </section>

      <style>{`
        .story-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 80px; align-items: center; }
        .story-visual { position: relative; }
        .story-img {
          background: linear-gradient(135deg, var(--navy) 0%, var(--navy2) 100%);
          border-radius: 16px; height: 420px; display: flex; align-items: center;
          justify-content: center; overflow: hidden; position: relative;
        }
        .story-img svg { opacity: 0.15; position: absolute; inset: 0; width: 100%; height: 100%; }
        .story-badge {
          position: absolute; bottom: -20px; right: -20px; background: var(--gold);
          color: var(--navy); padding: 20px 24px; border-radius: 12px; text-align: center;
          box-shadow: 0 8px 32px rgba(212,160,23,0.4);
        }
        .story-badge .big { font-size: 2.2rem; font-weight: 900; display: block; line-height: 1; }
        .story-badge .sm { font-size: 11px; font-weight: 600; margin-top: 4px; display: block; }
        .story-content .tag { color: var(--gold); font-size: 12px; font-weight: 600; letter-spacing: 2px; margin-bottom: 12px; display: block; }
        .story-content h2 { font-size: clamp(1.6rem, 2.5vw, 2.2rem); font-weight: 900; color: var(--navy); margin-bottom: 20px; line-height: 1.35; }
        .story-content p { color: var(--gray); font-size: 15px; line-height: 1.9; margin-bottom: 16px; }
        .story-content p strong { color: var(--navy); font-weight: 600; }
        .values-bg { background: white; }
        .values-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .value-card {
          background: var(--light); border-radius: 14px; padding: 32px 28px;
          border: 1px solid var(--light-gray); text-align: center; transition: all 0.3s;
          position: relative; overflow: hidden;
        }
        .value-card::after {
          content: ''; position: absolute; bottom: 0; left: 0; right: 0; height: 3px;
          background: var(--gold); transform: scaleX(0); transition: transform 0.3s; transform-origin: right;
        }
        .value-card:hover { transform: translateY(-6px); box-shadow: 0 24px 48px rgba(11,31,58,0.1); background: white; }
        .value-card:hover::after { transform: scaleX(1); }
        .value-icon {
          width: 64px; height: 64px; background: var(--navy); border-radius: 16px;
          margin: 0 auto 20px; display: flex; align-items: center; justify-content: center; font-size: 28px;
        }
        .value-card h3 { font-size: 16px; font-weight: 700; color: var(--navy); margin-bottom: 12px; }
        .value-card p { color: var(--gray); font-size: 13px; line-height: 1.8; }
        .timeline-section { background: var(--navy); padding: 80px 5%; }
        .timeline-section .section-title { color: white; }
        .timeline-section .section-sub { color: rgba(255,255,255,0.6); }
        .timeline { position: relative; max-width: 860px; margin: 0 auto; }
        .timeline::before { content: ''; position: absolute; right: 50%; top: 0; bottom: 0; width: 2px; background: rgba(212,160,23,0.3); }
        .tl-item { display: flex; gap: 40px; margin-bottom: 48px; position: relative; }
        .tl-item:nth-child(odd) { flex-direction: row-reverse; }
        .tl-content {
          flex: 1; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1);
          border-radius: 12px; padding: 24px 28px; transition: background 0.3s;
        }
        .tl-content:hover { background: rgba(255,255,255,0.1); }
        .tl-year { flex: 0 0 auto; width: 80px; display: flex; align-items: flex-start; justify-content: center; padding-top: 24px; position: relative; }
        .tl-year span { background: var(--gold); color: var(--navy); font-size: 13px; font-weight: 800; padding: 6px 12px; border-radius: 20px; position: relative; z-index: 1; }
        .tl-content h4 { color: white; font-size: 15px; font-weight: 700; margin-bottom: 8px; }
        .tl-content p { color: rgba(255,255,255,0.55); font-size: 13px; line-height: 1.7; }
        .stats-bar { background: var(--gold); padding: 50px 5%; }
        .stats-row { display: grid; grid-template-columns: repeat(4, 1fr); gap: 24px; text-align: center; }
        .stat-item .num { font-size: 2.6rem; font-weight: 900; color: var(--navy); line-height: 1; }
        .stat-item .lbl { color: rgba(11,31,58,0.65); font-size: 13px; margin-top: 8px; font-weight: 500; }
        .team-section { background: var(--light); padding: 80px 5%; }
        .team-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 28px; }
        .team-card {
          background: white; border-radius: 14px; overflow: hidden;
          border: 1px solid var(--light-gray); transition: all 0.3s;
        }
        .team-card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(11,31,58,0.1); }
        .team-card-top {
          background: linear-gradient(135deg, var(--navy), var(--navy2));
          padding: 32px 20px; text-align: center;
        }
        .team-avatar {
          width: 80px; height: 80px; border-radius: 50%; border: 3px solid var(--gold);
          margin: 0 auto 14px; display: flex; align-items: center; justify-content: center;
          font-size: 26px; font-weight: 800; color: var(--navy); background: var(--gold);
        }
        .team-card-top h4 { color: white; font-size: 15px; font-weight: 700; }
        .team-card-top span { color: var(--gold); font-size: 12px; font-weight: 500; }
        .team-card-body { padding: 20px; }
        .team-card-body p { color: var(--gray); font-size: 13px; line-height: 1.7; }
        .partners { background: white; padding: 60px 5%; }
        .partners-header { text-align: center; margin-bottom: 40px; }
        .partners-row { display: flex; gap: 20px; flex-wrap: wrap; justify-content: center; align-items: center; }
        .partner-pill {
          background: var(--light); border: 1px solid var(--light-gray); border-radius: 8px;
          padding: 14px 28px; font-size: 13px; font-weight: 600; color: var(--navy); transition: all 0.2s;
        }
        .partner-pill:hover { border-color: var(--gold); color: var(--gold); background: white; }
        .btn-dark-outline { border: 2px solid var(--navy); color: var(--navy); padding: 14px 36px; border-radius: 8px; text-decoration: none; font-size: 15px; font-weight: 700; display: inline-block; margin: 0 8px; }
        @media (max-width: 768px) {
          .story-grid { grid-template-columns: 1fr; }
          .values-grid { grid-template-columns: 1fr 1fr; }
          .stats-row { grid-template-columns: 1fr 1fr; }
          .timeline::before { display: none; }
          .tl-item, .tl-item:nth-child(odd) { flex-direction: column; }
        }
      `}</style>
    </div>
  )
}
