import { useState } from 'react'
import { Link } from 'react-router-dom'

function toggleFaq(e) {
  const el = e.currentTarget
  const ans = el.nextElementSibling
  const arrow = el.querySelector('.faq-arrow')
  const open = ans.classList.contains('open')
  document.querySelectorAll('.faq-a').forEach(a => a.classList.remove('open'))
  document.querySelectorAll('.faq-arrow').forEach(a => a.classList.remove('open'))
  if (!open) { ans.classList.add('open'); arrow.classList.add('open') }
}

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false)
  const [subject, setSubject] = useState('مشاوره تحصیلی')

  const subjects = ['مشاوره تحصیلی', 'ثبت‌نام', 'شهریه و تسهیلات', 'پشتیبانی فنی', 'سایر موضوعات']

  const faqs = [
    { q: 'چطور می‌توانم برای مشاوره تحصیلی رایگان ثبت‌نام کنم؟', a: 'کافی است فرم تماس بالا را تکمیل کنید یا با شماره ۰۲۱-۱۲۳۴۵۶۷۸ تماس بگیرید. مشاوران ما در اسرع وقت با شما تماس می‌گیرند و بهترین رشته را با توجه به علاقه و توانایی شما پیشنهاد می‌دهند.' },
    { q: 'آیا امکان پرداخت اقساطی شهریه وجود دارد؟', a: 'بله. ما طرح‌های متنوع اقساطی داریم. همچنین وام تحصیلی از طریق بانک صنعت و معدن و بورسیه‌های محدود برای دانشجویان مستعد در نظر گرفته شده است.' },
    { q: 'ترم‌های تحصیلی از چه تاریخی شروع می‌شوند؟', a: 'هر سال دو ترم اصلی داریم: مهر (شروع اول مهر) و بهمن (شروع اول بهمن). برخی دوره‌های کوتاه‌مدت نیز در تابستان برگزار می‌شوند.' },
    { q: 'آیا دوره‌های آنلاین هم ارائه می‌شود؟', a: 'بله. اکثر دروس نظری به صورت آنلاین در پلتفرم اختصاصی ما قابل دسترسی هستند. دروس عملی و کارگاهی نیاز به حضور دارند.' },
    { q: 'مدرک صادره از این مدرسه چه اعتباری دارد؟', a: 'مدارک ما مورد تأیید وزارت علوم، تحقیقات و فناوری و سازمان آموزش فنی‌وحرفه‌ای کشور هستند.' },
  ]

  const branches = [
    { tag: 'شعبه مرکزی', title: 'تهران — ونک', address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴', phone: '۰۲۱-۱۲۳۴۵۶۷۸', email: 'tehran@academy.ir' },
    { tag: 'شعبه اصفهان', title: 'اصفهان — چهارباغ', address: 'اصفهان، خیابان چهارباغ عباسی، ساختمان آموزش، طبقه سوم', phone: '۰۳۱-۹۸۷۶۵۴۳۲', email: 'isfahan@academy.ir' },
    { tag: 'شعبه مشهد', title: 'مشهد — احمدآباد', address: 'مشهد، بلوار احمدآباد، نبش کوچه هدف، پلاک ۸', phone: '۰۵۱-۱۱۲۲۳۳۴۴', email: 'mashhad@academy.ir' },
  ]

  return (
    <div className="contact-page">
      <section className="page-hero" style={{ padding: '80px 5% 70px' }}>
        <div className="breadcrumb"><Link to="/">خانه</Link><i>›</i><span>تماس با ما</span></div>
        <h1>چطور می‌توانیم <em>کمکتان</em> کنیم؟</h1>
        <p>تیم ما آماده پاسخگویی به سؤالات شماست. از مشاوره رایگان تحصیلی تا پشتیبانی فنی — در کنار شما هستیم.</p>
      </section>

      {/* Quick Info */}
      <div className="quick-info">
        <div className="info-grid">
          <div className="info-card">
            <div className="info-icon">📞</div>
            <h4>تلفن تماس</h4>
            <p><a href="tel:02112345678">۰۲۱-۱۲۳۴۵۶۷۸</a></p>
            <p style={{ marginTop: 4 }}><a href="tel:02187654321">۰۲۱-۸۷۶۵۴۳۲۱</a></p>
          </div>
          <div className="info-card">
            <div className="info-icon">✉️</div>
            <h4>پست الکترونیک</h4>
            <p><a href="mailto:info@academy.ir">info@academy.ir</a></p>
            <p style={{ marginTop: 4 }}><a href="mailto:support@academy.ir">support@academy.ir</a></p>
          </div>
          <div className="info-card">
            <div className="info-icon">📍</div>
            <h4>آدرس مرکزی</h4>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 1.7 }}>تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴</p>
          </div>
          <div className="info-card">
            <div className="info-icon">🕐</div>
            <h4>ساعت پاسخگویی</h4>
            <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 12, lineHeight: 1.7 }}>شنبه تا چهارشنبه<br/>۸:۰۰ صبح — ۵:۰۰ عصر</p>
          </div>
        </div>
      </div>

      {/* Main Contact */}
      <div className="contact-main">
        <div className="contact-grid">
          <div className="contact-info-col">
            <h2>اطلاعات تماس</h2>
            <div className="divider-gold"></div>
            <p>برای مشاوره رایگان، اطلاعات پذیرش، یا هرگونه سؤال با ما در تماس باشید.</p>
            <div className="hours-box">
              <div className="hours-header"><span>🗓 ساعات کاری هفتگی</span></div>
              <div className="hours-row"><span className="day">شنبه — چهارشنبه</span><span className="time">۸:۰۰ — ۱۷:۰۰ <span className="badge-open">باز</span></span></div>
              <div className="hours-row"><span className="day">پنجشنبه</span><span className="time">۸:۰۰ — ۱۳:۰۰</span></div>
              <div className="hours-row"><span className="day">جمعه</span><span className="closed">تعطیل</span></div>
              <div className="hours-row"><span className="day">تعطیلات رسمی</span><span className="closed">تعطیل</span></div>
            </div>
            <p style={{ fontSize: 13, color: 'var(--gray)', marginBottom: 14, fontWeight: 600 }}>ما را در شبکه‌های اجتماعی دنبال کنید</p>
            <div className="social-row">
              <a href="#" className="social-btn" title="اینستاگرام">📸</a>
              <a href="#" className="social-btn" title="تلگرام">✈️</a>
              <a href="#" className="social-btn" title="واتساپ">💬</a>
              <a href="#" className="social-btn" title="لینکدین">💼</a>
              <a href="#" className="social-btn" title="آپارات">🎬</a>
            </div>
          </div>

          <div className="contact-form-col">
            <p className="form-title">ارسال پیام</p>
            <p className="form-sub">فرم زیر را تکمیل کنید. معمولاً ظرف ۲۴ ساعت پاسخ می‌دهیم.</p>
            <p style={{ fontSize: 12, fontWeight: 600, color: 'var(--navy)', marginBottom: 10 }}>موضوع پیام را انتخاب کنید:</p>
            <div className="subject-tabs">
              {subjects.map(s => (
                <button key={s} className={`stab ${subject === s ? 'active' : ''}`} onClick={() => setSubject(s)}>{s}</button>
              ))}
            </div>
            <div className="form-row">
              <div className="form-group" style={{ marginBottom: 0 }}><label>نام <span>*</span></label><input type="text" className="form-control" placeholder="نام شما" /></div>
              <div className="form-group" style={{ marginBottom: 0 }}><label>نام خانوادگی <span>*</span></label><input type="text" className="form-control" placeholder="نام خانوادگی" /></div>
            </div>
            <div className="form-row" style={{ marginTop: 16 }}>
              <div className="form-group" style={{ marginBottom: 0 }}><label>شماره تماس <span>*</span></label><input type="tel" className="form-control" placeholder="۰۹۱۲-۳۴۵-۶۷۸۹" dir="ltr" style={{ textAlign: 'right' }} /></div>
              <div className="form-group" style={{ marginBottom: 0 }}><label>ایمیل</label><input type="email" className="form-control" placeholder="example@email.com" dir="ltr" style={{ textAlign: 'right' }} /></div>
            </div>
            <div className="form-group" style={{ marginTop: 16 }}>
              <label>رشته مورد نظر</label>
              <select className="form-control">
                <option value="" disabled selected>انتخاب کنید...</option>
                <option>فناوری اطلاعات و نرم‌افزار</option>
                <option>مهندسی و صنعت</option>
                <option>طراحی و هنرهای کاربردی</option>
                <option>مدیریت و کسب‌وکار</option>
                <option>بهداشت و پرستاری</option>
                <option>کشاورزی و محیط‌زیست</option>
              </select>
            </div>
            <div className="form-group">
              <label>متن پیام <span>*</span></label>
              <textarea className="form-control" placeholder="سؤال یا پیام خود را اینجا بنویسید..." style={{ resize: 'vertical', minHeight: 120 }}></textarea>
            </div>
            <button className="submit-btn" onClick={() => setSubmitted(true)} disabled={submitted}>
              {submitted ? 'ارسال شد ✓' : 'ارسال پیام ←'}
            </button>
            {submitted && (
              <div className="success-msg" style={{ display: 'block' }}>
                <div className="icon">✅</div>
                <h4>پیام شما با موفقیت ارسال شد!</h4>
                <p>تیم ما در اسرع وقت، حداکثر ظرف ۲۴ ساعت کاری، با شما تماس خواهد گرفت.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Map */}
      <div className="map-section">
        <div className="map-wrap">
          <svg className="map-grid-lines" viewBox="0 0 800 360" xmlns="http://www.w3.org/2000/svg">
            <defs><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#0B1F3A" strokeWidth="0.5"/></pattern></defs>
            <rect width="800" height="360" fill="url(#grid)"/>
            <circle cx="400" cy="180" r="60" fill="none" stroke="#D4A017" strokeWidth="1.5" strokeDasharray="6 4"/>
            <circle cx="400" cy="180" r="100" fill="none" stroke="#D4A017" strokeWidth="0.8" strokeDasharray="4 8" opacity="0.5"/>
            <line x1="350" y1="180" x2="400" y2="130" stroke="#D4A017" strokeWidth="1.5"/>
            <line x1="400" y1="130" x2="450" y2="180" stroke="#D4A017" strokeWidth="1.5"/>
            <line x1="350" y1="180" x2="450" y2="180" stroke="#D4A017" strokeWidth="1.5"/>
          </svg>
          <div className="map-overlay">
            <div className="pin">📍</div>
            <h3>مدرسه عالی مهارتی ایران — شعبه مرکزی</h3>
            <p>تهران، خیابان ولیعصر، بالاتر از میدان ونک، پلاک ۱۲۴</p>
            <a href="#" className="map-btn">مشاهده در نقشه ↗</a>
          </div>
        </div>
      </div>

      {/* Branches */}
      <div className="branches">
        <div className="section-header">
          <span className="section-tag">شعبات سراسری</span>
          <h2 className="section-title">شعبه‌های ما در کشور</h2>
        </div>
        <div className="branch-grid">
          {branches.map((b, i) => (
            <div className="branch-card" key={i}>
              <span className="branch-tag">{b.tag}</span>
              <h4>{b.title}</h4>
              <div className="branch-info">
                <div className="branch-info-row"><span className="ic">📍</span><span>{b.address}</span></div>
                <div className="branch-info-row"><span className="ic">📞</span><span>{b.phone}</span></div>
                <div className="branch-info-row"><span className="ic">✉️</span><span>{b.email}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ */}
      <section className="faq-section">
        <div className="section-header">
          <span className="section-tag">سؤالات متداول</span>
          <h2 className="section-title">پاسخ به سؤالات رایج</h2>
        </div>
        <div className="faq-list">
          {faqs.map((f, i) => (
            <div className="faq-item" key={i}>
              <div className="faq-q" onClick={toggleFaq}>
                <span>{f.q}</span>
                <span className="faq-arrow">▾</span>
              </div>
              <div className="faq-a"><p>{f.a}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta">
        <h2>هنوز سؤال داری؟</h2>
        <p>مشاوران ما آماده‌اند تا بهترین مسیر تحصیلی را برای تو مشخص کنند.</p>
        <a href="tel:02112345678" className="btn-dark">📞 تماس مستقیم</a>
        <Link to="/courses" className="btn-outline-dark">مشاهده رشته‌ها</Link>
      </section>

      <style>{`
        .quick-info { background: var(--navy); padding: 60px 5%; }
        .info-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .info-card { background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.1); border-radius: 14px; padding: 28px 22px; text-align: center; transition: all 0.3s; }
        .info-card:hover { background: rgba(212,160,23,0.12); border-color: rgba(212,160,23,0.3); transform: translateY(-4px); }
        .info-icon { width: 52px; height: 52px; background: rgba(212,160,23,0.15); border: 1px solid rgba(212,160,23,0.3); border-radius: 12px; margin: 0 auto 16px; display: flex; align-items: center; justify-content: center; font-size: 22px; }
        .info-card h4 { color: white; font-size: 13px; font-weight: 600; margin-bottom: 8px; }
        .info-card p { color: rgba(255,255,255,0.5); font-size: 12px; line-height: 1.7; }
        .info-card a { color: var(--gold); text-decoration: none; font-size: 13px; font-weight: 500; }
        .contact-main { padding: 80px 5%; background: var(--light); }
        .contact-grid { display: grid; grid-template-columns: 1fr 1.6fr; gap: 60px; align-items: start; }
        .contact-info-col h2 { font-size: 1.6rem; font-weight: 800; color: var(--navy); margin-bottom: 12px; }
        .contact-info-col p { color: var(--gray); font-size: 14px; line-height: 1.9; margin-bottom: 32px; }
        .hours-box { background: white; border-radius: 12px; border: 1px solid var(--light-gray); overflow: hidden; margin-bottom: 24px; }
        .hours-header { background: var(--navy); padding: 14px 20px; display: flex; align-items: center; gap: 10px; }
        .hours-header span { color: white; font-size: 13px; font-weight: 600; }
        .hours-row { display: flex; justify-content: space-between; align-items: center; padding: 12px 20px; border-bottom: 1px solid var(--light-gray); font-size: 13px; }
        .hours-row:last-child { border-bottom: none; }
        .hours-row .day { color: var(--gray); }
        .hours-row .time { color: var(--navy); font-weight: 600; }
        .hours-row .closed { color: #dc2626; font-weight: 500; }
        .badge-open { background: #dcfce7; color: #15803d; font-size: 10px; padding: 3px 8px; border-radius: 20px; font-weight: 600; }
        .social-row { display: flex; gap: 12px; margin-top: 8px; }
        .social-btn { width: 44px; height: 44px; border-radius: 10px; background: var(--navy); display: flex; align-items: center; justify-content: center; font-size: 18px; text-decoration: none; transition: all 0.2s; border: 1px solid rgba(255,255,255,0.1); }
        .social-btn:hover { background: var(--gold); transform: translateY(-2px); }
        .contact-form-col { background: white; border-radius: 16px; padding: 40px; border: 1px solid var(--light-gray); box-shadow: 0 8px 40px rgba(11,31,58,0.06); }
        .form-title { font-size: 1.2rem; font-weight: 800; color: var(--navy); margin-bottom: 6px; }
        .form-sub { color: var(--gray); font-size: 13px; margin-bottom: 28px; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; margin-bottom: 16px; }
        .form-group { margin-bottom: 16px; }
        .form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--navy); margin-bottom: 7px; }
        .form-group label span { color: #dc2626; }
        .subject-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 20px; }
        .stab { padding: 8px 16px; border-radius: 20px; border: 1.5px solid var(--light-gray); font-size: 12px; font-weight: 500; color: var(--gray); cursor: pointer; transition: all 0.2s; background: var(--light); font-family: 'Vazirmatn', sans-serif; }
        .stab:hover, .stab.active { background: var(--navy); color: var(--gold); border-color: var(--navy); }
        .submit-btn { width: 100%; padding: 15px; background: var(--navy); color: white; border: none; border-radius: 10px; font-family: 'Vazirmatn', sans-serif; font-size: 15px; font-weight: 700; cursor: pointer; transition: all 0.2s; margin-top: 8px; }
        .submit-btn:hover { background: var(--navy2); transform: translateY(-1px); }
        .submit-btn:disabled { opacity: 0.8; cursor: default; }
        .success-msg { background: var(--success-bg); border: 1.5px solid #86efac; border-radius: 10px; padding: 20px 24px; text-align: center; margin-top: 16px; }
        .success-msg .icon { font-size: 2rem; margin-bottom: 8px; }
        .success-msg h4 { color: var(--success); font-size: 15px; font-weight: 700; margin-bottom: 4px; }
        .success-msg p { color: #166534; font-size: 13px; }
        .map-section { padding: 0 5% 80px; background: var(--light); }
        .map-wrap { border-radius: 16px; overflow: hidden; border: 1px solid var(--light-gray); position: relative; height: 360px; background: linear-gradient(135deg, #e8e6e0, #d5d2c8); display: flex; align-items: center; justify-content: center; }
        .map-overlay { text-align: center; position: relative; z-index: 1; }
        .map-overlay .pin { font-size: 3rem; margin-bottom: 12px; }
        .map-overlay h3 { color: var(--navy); font-size: 16px; font-weight: 700; margin-bottom: 6px; }
        .map-overlay p { color: var(--gray); font-size: 13px; margin-bottom: 16px; }
        .map-btn { background: var(--navy); color: white; padding: 11px 24px; border-radius: 8px; text-decoration: none; font-size: 13px; font-weight: 600; display: inline-block; transition: background 0.2s; }
        .map-btn:hover { background: var(--navy2); }
        .map-grid-lines { position: absolute; inset: 0; opacity: 0.15; width: 100%; height: 100%; }
        .branches { padding: 0 5% 80px; background: var(--light); }
        .branch-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        .branch-card { background: white; border-radius: 12px; padding: 24px; border: 1px solid var(--light-gray); transition: all 0.3s; position: relative; overflow: hidden; }
        .branch-card::before { content: ''; position: absolute; top: 0; right: 0; width: 4px; height: 0; background: var(--gold); transition: height 0.3s; border-radius: 0 12px 12px 0; }
        .branch-card:hover { box-shadow: 0 12px 32px rgba(11,31,58,0.09); transform: translateY(-3px); }
        .branch-card:hover::before { height: 100%; }
        .branch-tag { display: inline-block; background: rgba(212,160,23,0.12); color: var(--gold); font-size: 11px; font-weight: 600; padding: 4px 12px; border-radius: 20px; margin-bottom: 14px; }
        .branch-card h4 { font-size: 15px; font-weight: 700; color: var(--navy); margin-bottom: 10px; }
        .branch-info { display: flex; flex-direction: column; gap: 7px; }
        .branch-info-row { display: flex; align-items: flex-start; gap: 8px; font-size: 12px; color: var(--gray); }
        .branch-info-row .ic { font-size: 14px; flex-shrink: 0; margin-top: 1px; }
        .faq-section { background: white; padding: 80px 5%; }
        .faq-list { max-width: 760px; margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
        .faq-item { background: var(--light); border-radius: 10px; border: 1px solid var(--light-gray); overflow: hidden; }
        .faq-q { padding: 18px 22px; display: flex; justify-content: space-between; align-items: center; cursor: pointer; transition: background 0.2s; }
        .faq-q:hover { background: #eeebe4; }
        .faq-q span { font-size: 14px; font-weight: 600; color: var(--navy); }
        .faq-arrow { font-size: 18px; color: var(--gold); transition: transform 0.3s; display: inline-block; }
        .faq-a { max-height: 0; overflow: hidden; transition: max-height 0.35s ease, padding 0.3s; }
        .faq-a.open { max-height: 200px; padding: 0 22px 18px; }
        .faq-a p { color: var(--gray); font-size: 13px; line-height: 1.85; }
        .faq-arrow.open { transform: rotate(180deg); }
        @media (max-width: 900px) {
          .info-grid { grid-template-columns: 1fr 1fr; }
          .contact-grid { grid-template-columns: 1fr; }
          .branch-grid { grid-template-columns: 1fr 1fr; }
          .form-row { grid-template-columns: 1fr; }
        }
        @media (max-width: 600px) { .branch-grid { grid-template-columns: 1fr; } }
      `}</style>
    </div>
  )
}
