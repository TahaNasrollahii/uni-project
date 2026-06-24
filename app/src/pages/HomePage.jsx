import { Link } from 'react-router-dom'

export default function HomePage() {
  const programs = [
    { icon: '💻', title: 'فناوری اطلاعات و نرم‌افزار', desc: 'برنامه‌نویسی، طراحی وب، پایگاه داده و امنیت سایبری با مدرک معتبر' },
    { icon: '⚙️', title: 'مهندسی و صنعت', desc: 'تکنسین برق، الکترونیک، ماشین‌افزار و اتوماسیون صنعتی' },
    { icon: '🎨', title: 'طراحی و هنرهای کاربردی', desc: 'طراحی گرافیک، UX/UI، تصویرسازی دیجیتال و معماری داخلی' },
    { icon: '📊', title: 'مدیریت و کسب‌وکار', desc: 'مدیریت پروژه، کارآفرینی، حسابداری و بازاریابی دیجیتال' },
    { icon: '🏥', title: 'بهداشت و پرستاری', desc: 'دستیار پزشک، تکنسین آزمایشگاه، بهیاری و بهداشت محیط' },
    { icon: '🌱', title: 'کشاورزی و محیط‌زیست', desc: 'کشاورزی هوشمند، گلخانه‌داری، منابع طبیعی و محیط‌زیست' },
  ]

  const whyUs = [
    { num: '۰۱', title: 'کارگاه‌های مجهز', desc: 'فضاهای آموزشی مدرن با تجهیزات روز دنیا برای یادگیری عملی' },
    { num: '۰۲', title: 'اساتید متخصص', desc: 'مدرسین با سابقه صنعتی واقعی، نه فقط آکادمیک' },
    { num: '۰۳', title: 'ارتباط با صنعت', desc: 'قراردادهای همکاری با بیش از ۲۰۰ شرکت برای کارآموزی و اشتغال' },
    { num: '۰۴', title: 'مدرک معتبر', desc: 'گواهینامه‌های مورد تأیید وزارت علوم و سازمان فنی‌وحرفه‌ای' },
    { num: '۰۵', title: 'حمایت مالی', desc: 'تسهیلات ویژه، وام تحصیلی و بورسیه برای دانشجویان مستعد' },
    { num: '۰۶', title: 'آموزش ترکیبی', desc: 'امکان یادگیری حضوری و آنلاین برای انعطاف بیشتر' },
  ]

  const instructors = [
    { initials: 'رم', name: 'دکتر رضا محمدی', field: 'مهندسی نرم‌افزار', desc: '۱۵ سال سابقه در شرکت‌های فناوری معتبر' },
    { initials: 'سا', name: 'مهندس سارا احمدی', field: 'طراحی UX/UI', desc: 'طراح ارشد در پروژه‌های بین‌المللی' },
    { initials: 'کر', name: 'دکتر کامران رضایی', field: 'اتوماسیون صنعتی', desc: 'محقق و مشاور صنایع بزرگ کشور' },
    { initials: 'نح', name: 'مهندس نگار حسینی', field: 'کشاورزی هوشمند', desc: 'بنیانگذار استارتاپ کشاورزی دیجیتال' },
  ]

  return (
    <div className="home-page">
      {/* Hero */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">🎓 مورد تأیید وزارت علوم، تحقیقات و فناوری</span>
          <h1>آینده‌ات را با <em>مهارت</em> بساز</h1>
          <p>مدرسه عالی مهارتی ایران با بیش از ۲۰ سال سابقه، محیطی حرفه‌ای برای یادگیری مهارت‌های فنی و تخصصی فراهم کرده است. اینجا نظریه و عمل در کنار هم قرار می‌گیرند.</p>
          <div className="hero-btns">
            <Link to="/courses" className="btn-primary">مشاهده رشته‌ها</Link>
            <Link to="/about" className="btn-outline">آشنایی با مدرسه</Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><div className="num">۱۲۰۰+</div><div className="lbl">دانش‌آموخته موفق</div></div>
            <div className="stat"><div className="num">۴۵+</div><div className="lbl">رشته تخصصی</div></div>
            <div className="stat"><div className="num">۹۲٪</div><div className="lbl">نرخ اشتغال</div></div>
            <div className="stat"><div className="num">۲۰+</div><div className="lbl">سال تجربه</div></div>
          </div>
        </div>
        <div className="hero-visual">
          <svg viewBox="0 0 400 400" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="200" cy="200" r="180" stroke="white" strokeWidth="1.5" strokeDasharray="8 6"/>
            <circle cx="200" cy="200" r="120" stroke="white" strokeWidth="1" strokeDasharray="4 8"/>
            <circle cx="200" cy="200" r="60" stroke="white" strokeWidth="1" fill="rgba(255,255,255,0.05)"/>
            <line x1="200" y1="20" x2="200" y2="380" stroke="white" strokeWidth="0.5" strokeDasharray="4 6"/>
            <line x1="20" y1="200" x2="380" y2="200" stroke="white" strokeWidth="0.5" strokeDasharray="4 6"/>
          </svg>
        </div>
      </section>

      {/* Programs */}
      <section className="section programs">
        <div className="section-header">
          <span className="section-tag">رشته‌های تخصصی</span>
          <h2 className="section-title">دوره‌های آموزشی ما</h2>
          <p className="section-sub">آموزش‌های ما بر پایه نیاز بازار کار طراحی شده‌اند تا شما را برای حضور حرفه‌ای آماده کنند.</p>
        </div>
        <div className="cards-grid">
          {programs.map((p, i) => (
            <div className="card" key={i}>
              <div className="card-icon">{p.icon}</div>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <Link to="/courses" className="card-link">مشاهده دوره‌ها ←</Link>
            </div>
          ))}
        </div>
      </section>

      {/* Why Us */}
      <section className="section why-us">
        <div className="section-header">
          <span className="section-tag" style={{ color: 'var(--gold)' }}>چرا ما؟</span>
          <h2 className="section-title">چرا مدرسه عالی مهارتی ایران؟</h2>
          <p className="section-sub" style={{ color: 'rgba(255,255,255,0.6)' }}>ما محیطی فراهم کرده‌ایم که یادگیری را به تجربه‌ای ماندگار تبدیل می‌کند.</p>
        </div>
        <div className="why-grid">
          {whyUs.map((w, i) => (
            <div className="why-card" key={i}>
              <div className="why-num">{w.num}</div>
              <h4>{w.title}</h4>
              <p>{w.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Instructors */}
      <section className="section instructors">
        <div className="section-header">
          <span className="section-tag">تیم آموزشی</span>
          <h2 className="section-title">اساتید برجسته ما</h2>
          <p className="section-sub">با متخصصانی یاد بگیرید که در صنعت تجربه واقعی دارند.</p>
        </div>
        <div className="inst-grid">
          {instructors.map((inst, i) => (
            <Link to="/teachers" key={i} style={{ textDecoration: 'none' }}>
              <div className="inst-card">
                <div className="inst-avatar">{inst.initials}</div>
                <h4>{inst.name}</h4>
                <span>{inst.field}</span>
                <p>{inst.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>آماده‌ای مهارتت رو شروع کنی؟</h2>
        <p>همین الان ثبت‌نام کن و از مشاوره رایگان تحصیلی بهره‌مند شو.<br/>جای خالی محدود است!</p>
        <Link to="/register" className="btn-dark">مشاوره رایگان بگیر</Link>
      </section>

      <style>{`
        .home-page .hero {
          background: linear-gradient(135deg, var(--navy) 0%, var(--navy2) 50%, #1a3a6b 100%);
          min-height: 92vh; display: flex; align-items: center; padding: 0 5%;
          position: relative; overflow: hidden;
        }
        .home-page .hero::before {
          content: ''; position: absolute; top: -100px; left: -100px;
          width: 600px; height: 600px; border-radius: 50%;
          background: rgba(212,160,23,0.06); pointer-events: none;
        }
        .home-page .hero::after {
          content: ''; position: absolute; bottom: -150px; right: 5%;
          width: 400px; height: 400px; border-radius: 50%;
          background: rgba(212,160,23,0.04); pointer-events: none;
        }
        .hero-content { max-width: 55%; z-index: 1; }
        .hero-tag {
          background: rgba(212,160,23,0.15); border: 1px solid rgba(212,160,23,0.4);
          color: var(--gold); font-size: 12px; padding: 6px 16px; border-radius: 20px;
          display: inline-block; margin-bottom: 24px; font-weight: 500;
        }
        .home-page .hero h1 {
          color: white; font-size: clamp(2rem, 4vw, 3.2rem); font-weight: 900;
          line-height: 1.3; margin-bottom: 20px;
        }
        .home-page .hero h1 em { color: var(--gold); font-style: normal; }
        .home-page .hero p {
          color: rgba(255,255,255,0.7); font-size: 16px; line-height: 1.9;
          margin-bottom: 36px; font-weight: 300;
        }
        .hero-btns { display: flex; gap: 16px; flex-wrap: wrap; }
        .hero-visual {
          position: absolute; left: 5%; top: 50%; transform: translateY(-50%);
          width: 380px; height: 380px; opacity: 0.12;
        }
        .hero-visual svg { width: 100%; height: 100%; }
        .hero-stats {
          display: flex; gap: 40px; margin-top: 56px; padding-top: 40px;
          border-top: 1px solid rgba(255,255,255,0.1);
        }
        .stat .num { color: var(--gold); font-size: 2rem; font-weight: 900; }
        .stat .lbl { color: rgba(255,255,255,0.6); font-size: 12px; margin-top: 4px; }
        .programs { background: white; }
        .cards-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px; }
        .card {
          background: var(--light); border-radius: 12px; padding: 28px;
          border: 1px solid var(--light-gray); transition: all 0.3s; cursor: pointer;
          position: relative; overflow: hidden;
        }
        .card::before {
          content: ''; position: absolute; top: 0; right: 0; width: 4px; height: 0;
          background: var(--gold); transition: height 0.3s; border-radius: 0 12px 12px 0;
        }
        .card:hover { transform: translateY(-4px); box-shadow: 0 20px 40px rgba(11,31,58,0.12); background: white; }
        .card:hover::before { height: 100%; }
        .card-icon {
          width: 52px; height: 52px; background: var(--navy); border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          font-size: 22px; margin-bottom: 20px;
        }
        .card h3 { font-size: 16px; font-weight: 700; color: var(--navy); margin-bottom: 10px; }
        .card p { color: var(--gray); font-size: 13px; line-height: 1.8; }
        .card-link { color: var(--gold); font-size: 12px; font-weight: 600; margin-top: 20px; display: inline-block; }
        .why-us { background: var(--navy); }
        .why-us .section-title { color: white; }
        .why-us .section-sub { color: rgba(255,255,255,0.6); }
        .why-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px; }
        .why-card {
          background: rgba(255,255,255,0.05); border: 1px solid rgba(255,255,255,0.08);
          border-radius: 10px; padding: 28px; transition: background 0.3s;
        }
        .why-card:hover { background: rgba(255,255,255,0.08); }
        .why-num { font-size: 2.5rem; font-weight: 900; color: var(--gold); opacity: 0.3; margin-bottom: 12px; }
        .why-card h4 { color: white; font-size: 15px; font-weight: 600; margin-bottom: 10px; }
        .why-card p { color: rgba(255,255,255,0.5); font-size: 13px; line-height: 1.7; }
        .instructors { background: white; }
        .inst-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 24px; }
        .inst-card { text-align: center; padding: 24px; transition: all 0.3s; border-radius: 12px; }
        .inst-card:hover { background: var(--light); }
        .inst-avatar {
          width: 90px; height: 90px; border-radius: 50%; margin: 0 auto 16px;
          border: 3px solid var(--gold); display: flex; align-items: center;
          justify-content: center; font-size: 28px; font-weight: 700; color: var(--navy);
          background: linear-gradient(135deg, #e8e6e0, #d0cdc5);
        }
        .inst-card h4 { font-size: 15px; font-weight: 700; color: var(--navy); margin-bottom: 6px; }
        .inst-card span { color: var(--gold); font-size: 12px; font-weight: 500; }
        .inst-card p { color: var(--gray); font-size: 12px; margin-top: 8px; line-height: 1.7; }
        @media (max-width: 768px) {
          .hero-content { max-width: 100%; }
          .hero-visual { display: none; }
          .home-page .hero { min-height: 80vh; }
        }
      `}</style>
    </div>
  )
}
