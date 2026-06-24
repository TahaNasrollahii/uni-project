import { useState } from 'react'
import { Link } from 'react-router-dom'

const courseOptions = [
  { value: 'web', name: 'برنامه‌نویسی وب', sub: 'فول‌استک — ۴ ترم', icon: '🌐', badge: 'hot', cat: 'it' },
  { value: 'ai', name: 'هوش مصنوعی', sub: 'یادگیری ماشین — ۴ ترم', icon: '🤖', badge: 'new', cat: 'it' },
  { value: 'security', name: 'امنیت سایبری', sub: 'تست نفوذ — ۳ ترم', icon: '🔒', cat: 'it' },
  { value: 'plc', name: 'اتوماسیون صنعتی', sub: 'PLC و SCADA — ۳ ترم', icon: '🏭', badge: 'hot', cat: 'eng' },
  { value: 'ux', name: 'طراحی UX/UI', sub: 'Figma و XD — ۳ ترم', icon: '🖥️', cat: 'design' },
  { value: 'graphic', name: 'گرافیک دیجیتال', sub: 'Illustrator — ۲ ترم', icon: '🎭', cat: 'design' },
  { value: 'marketing', name: 'بازاریابی دیجیتال', sub: 'SEO و Ads — ۲ ترم', icon: '📣', cat: 'biz' },
  { value: 'mobile', name: 'توسعه موبایل', sub: 'Flutter — ۳ ترم', icon: '📱', badge: 'new', cat: 'it' },
]

function toPersian(n) { return n.toString().replace(/\d/g, d => '۰۱۲۳۴۵۶۷۸۹'[d]) }

export default function RegisterPage() {
  const [step, setStep] = useState(1)
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [courseFilter, setCourseFilter] = useState('all')
  const [selectedSlot, setSelectedSlot] = useState(null)
  const [selectedDays, setSelectedDays] = useState([])
  const [timeSlot, setTimeSlot] = useState(null)
  const [payMethod, setPayMethod] = useState(null)

  const totalSteps = 4

  const filteredCourses = courseFilter === 'all'
    ? courseOptions
    : courseOptions.filter(c => c.cat === courseFilter)

  const nextStep = () => { if (step < totalSteps) setStep(step + 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const prevStep = () => { if (step > 1) setStep(step - 1); window.scrollTo({ top: 0, behavior: 'smooth' }) }
  const submitForm = () => { setStep(5); window.scrollTo({ top: 0, behavior: 'smooth' }) }

  const toggleDay = (day) => {
    setSelectedDays(prev => prev.includes(day) ? prev.filter(d => d !== day) : [...prev, day])
  }

  return (
    <div className="register-page">
      {/* Hero */}
      <section className="page-hero" style={{ padding: '52px 5% 48px' }}>
        <div className="hero-inner">
          <div className="hero-text">
            <h1>ثبت‌نام در <em>مدرسه عالی مهارتی</em></h1>
            <p>فقط چند دقیقه وقت می‌برد. اطلاعات را تکمیل کنید و مسیر حرفه‌ای‌تان را شروع کنید.</p>
          </div>
          <div className="hero-perks">
            <div className="perk"><span className="pi">✅</span> مشاوره رایگان</div>
            <div className="perk"><span className="pi">💳</span> پرداخت اقساطی</div>
            <div className="perk"><span className="pi">🎓</span> مدرک معتبر</div>
            <div className="perk"><span className="pi">💼</span> ضمانت اشتغال</div>
          </div>
        </div>
      </section>

      {/* Stepper */}
      <div className="stepper-wrap">
        <div className="stepper">
          {[1, 2, 3, 4].map(s => (
            <div className={`step ${step === s ? 'active' : ''} ${step > s ? 'done' : ''}`} key={s}>
              <div className="step-circle">{step > s ? '✓' : toPersian(s)}</div>
              <span className="step-label">{['اطلاعات شخصی', 'انتخاب رشته', 'زمان‌بندی', 'پرداخت'][s - 1]}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="main-wrap">
        <div>
          <div className="form-card">
            {/* Step 1 */}
            {step === 1 && (
              <div className="form-step">
                <div className="form-card-header">
                  <div className="fch-icon">👤</div>
                  <div className="fch-text"><h2>اطلاعات شخصی</h2><p>لطفاً اطلاعات خود را با دقت وارد کنید</p></div>
                </div>
                <div style={{ padding: '32px 36px' }}>
                  <div className="form-row">
                    <div className="form-group"><label>نام <span className="req">*</span></label><input type="text" className="form-control" placeholder="نام خود را وارد کنید" /></div>
                    <div className="form-group"><label>نام خانوادگی <span className="req">*</span></label><input type="text" className="form-control" placeholder="نام خانوادگی" /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>شماره موبایل <span className="req">*</span></label><input type="tel" className="form-control" placeholder="۰۹۱۲-۳۴۵-۶۷۸۹" dir="ltr" style={{ textAlign: 'right' }} /></div>
                    <div className="form-group"><label>ایمیل</label><input type="email" className="form-control" placeholder="example@email.com" dir="ltr" style={{ textAlign: 'right' }} /></div>
                  </div>
                  <div className="form-row">
                    <div className="form-group"><label>تاریخ تولد</label><input type="text" className="form-control" placeholder="۱۳۸۰/۰۶/۱۵" dir="ltr" style={{ textAlign: 'right' }} /></div>
                    <div className="form-group">
                      <label>جنسیت <span className="req">*</span></label>
                      <select className="form-control"><option value="" disabled selected>انتخاب کنید</option><option>مرد</option><option>زن</option><option>ترجیح می‌دهم نگویم</option></select>
                    </div>
                  </div>
                  <div className="form-group">
                    <label>آخرین مدرک تحصیلی <span className="req">*</span></label>
                    <select className="form-control"><option value="" disabled selected>مقطع تحصیلی را انتخاب کنید</option><option>زیر دیپلم</option><option>دیپلم</option><option>کاردانی (فوق دیپلم)</option><option>کارشناسی (لیسانس)</option><option>کارشناسی ارشد</option><option>دکترا</option></select>
                  </div>
                  <div className="form-group">
                    <label>آدرس محل سکونت</label>
                    <input type="text" className="form-control" placeholder="شهر، خیابان، پلاک..." />
                    <div className="field-hint">برای ارسال مدرک و کارت دانشجویی استفاده می‌شود</div>
                  </div>
                  <div style={{ background: 'rgba(212,160,23,0.08)', border: '1px solid rgba(212,160,23,0.25)', borderRadius: 10, padding: '14px 18px', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>🔒</span>
                    <p style={{ fontSize: 12, color: 'var(--gray)', lineHeight: 1.7 }}>اطلاعات شما کاملاً محرمانه است و صرفاً برای فرآیند ثبت‌نام استفاده می‌شود.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <div className="form-step">
                <div className="form-card-header">
                  <div className="fch-icon">📚</div>
                  <div className="fch-text"><h2>انتخاب رشته</h2><p>رشته مورد علاقه‌ات را انتخاب کن</p></div>
                </div>
                <div style={{ padding: '32px 36px' }}>
                  <div className="form-group">
                    <label>حوزه تخصصی</label>
                    <select className="form-control" value={courseFilter} onChange={e => setCourseFilter(e.target.value)}>
                      <option value="all">همه رشته‌ها</option>
                      <option value="it">💻 فناوری اطلاعات</option>
                      <option value="eng">⚙️ مهندسی و صنعت</option>
                      <option value="design">🎨 طراحی</option>
                      <option value="biz">📊 مدیریت</option>
                    </select>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)', marginBottom: 14 }}>رشته دلخواه را انتخاب کنید: <span className="req" style={{ color: 'var(--red)' }}>*</span></p>
                  <div className="course-picker">
                    {filteredCourses.map(c => (
                      <div key={c.value}
                        className={`cp-item ${selectedCourse === c.value ? 'selected' : ''}`}
                        onClick={() => setSelectedCourse(c.value)}>
                        <div className="cp-check"></div>
                        <span className="cp-icon">{c.icon}</span>
                        <div className="cp-name">{c.name}</div>
                        <div className="cp-sub">{c.sub}</div>
                        {c.badge && <span className={`cp-badge badge-${c.badge}`}>{c.badge === 'hot' ? 'پرتقاضا' : 'جدید'}</span>}
                      </div>
                    ))}
                  </div>
                  <div className="form-group" style={{ marginTop: 8 }}>
                    <label>آشنایی قبلی با این حوزه</label>
                    <select className="form-control"><option value="" disabled selected>سطح فعلی خود را انتخاب کنید</option><option>کاملاً مبتدی</option><option>آشنایی مقدماتی</option><option>سطح متوسط</option><option>پیشرفته</option></select>
                  </div>
                  <div className="form-group">
                    <label>هدف از یادگیری</label>
                    <select className="form-control"><option value="" disabled selected>انتخاب کنید</option><option>پیدا کردن شغل جدید</option><option>ارتقاء شغلی</option><option>راه‌اندازی کسب‌وکار</option><option>علاقه شخصی</option><option>مهاجرت</option></select>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step === 3 && (
              <div className="form-step">
                <div className="form-card-header">
                  <div className="fch-icon">🗓️</div>
                  <div className="fch-text"><h2>زمان‌بندی کلاس‌ها</h2><p>زمان مناسب خود را انتخاب کنید</p></div>
                </div>
                <div style={{ padding: '32px 36px' }}>
                  <div className="form-group">
                    <label>ترم شروع <span className="req">*</span></label>
                    <select className="form-control"><option value="" disabled selected>انتخاب کنید</option><option>مهر ۱۴۰۴ (شروع ۱ مهر)</option><option>بهمن ۱۴۰۴ (شروع ۱ بهمن)</option><option>تابستان ۱۴۰۴ — دوره فشرده</option></select>
                  </div>
                  <div className="form-group">
                    <label>نوع آموزش <span className="req">*</span></label>
                    <div className="time-slots">
                      {['🏫 حضوری', '💻 آنلاین', '🔀 ترکیبی (هیبرید)'].map(s => (
                        <button key={s} type="button" className={`ts-btn ${selectedSlot === s ? 'selected' : ''}`} onClick={() => setSelectedSlot(s)}>{s}</button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>روزهای ترجیحی <span className="req">*</span></label>
                    <div className="time-slots">
                      {['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه'].map(d => (
                        <button key={d} type="button" className={`ts-btn ${selectedDays.includes(d) ? 'selected' : ''}`} onClick={() => toggleDay(d)}>{d}</button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>بازه زمانی کلاس <span className="req">*</span></label>
                    <div className="time-slots">
                      {['🌅 صبح (۸–۱۲)', '☀️ ظهر (۱۲–۱۶)', '🌆 عصر (۱۶–۲۰)', '🌙 شب (۲۰–۲۲)'].map(t => (
                        <button key={t} type="button" className={`ts-btn ${timeSlot === t ? 'selected' : ''}`} onClick={() => setTimeSlot(t)}>{t}</button>
                      ))}
                    </div>
                  </div>
                  <div className="form-group">
                    <label>شعبه مورد نظر</label>
                    <select className="form-control"><option value="" disabled selected>انتخاب کنید</option><option>تهران — ونک (مرکزی)</option><option>اصفهان — چهارباغ</option><option>مشهد — احمدآباد</option><option>آنلاین (بدون شعبه)</option></select>
                  </div>
                  <div className="form-group">
                    <label>نیازهای خاص یا توضیحات</label>
                    <textarea className="form-control" rows="3" placeholder="اگر نیاز خاصی دارید یا سؤالی دارید اینجا بنویسید..."></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4 */}
            {step === 4 && (
              <div className="form-step">
                <div className="form-card-header">
                  <div className="fch-icon">💳</div>
                  <div className="fch-text"><h2>روش پرداخت</h2><p>شیوه پرداخت دلخواه خود را انتخاب کنید</p></div>
                </div>
                <div style={{ padding: '32px 36px' }}>
                  <div className="price-summary">
                    <div className="ps-row"><span className="label">شهریه کل دوره</span><span className="value">۱۲,۰۰۰,۰۰۰ تومان</span></div>
                    <div className="ps-row"><span className="label">هزینه ثبت‌نام</span><span className="value">۳۰۰,۰۰۰ تومان</span></div>
                    <div className="ps-row"><span className="label">تخفیف ترم اول</span><span className="value" style={{ color: 'var(--green)' }}>— ۱,۵۰۰,۰۰۰ تومان</span></div>
                    <div className="ps-row total"><span className="label">مبلغ قابل پرداخت</span><span className="value">۱۰,۸۰۰,۰۰۰ تومان</span></div>
                  </div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: 'var(--navy)', marginBottom: 14 }}>شیوه پرداخت: <span className="req" style={{ color: 'var(--red)' }}>*</span></p>
                  <div className="pay-methods">
                    {[
                      { icon: '💳', title: 'پرداخت آنلاین', desc: 'پرداخت کامل یکجا' },
                      { icon: '📆', title: 'اقساط ۶ ماهه', desc: 'ماهی ۱,۸۰۰,۰۰۰ تومان' },
                      { icon: '📅', title: 'اقساط ۱۲ ماهه', desc: 'ماهی ۹۰۰,۰۰۰ تومان' },
                      { icon: '🏦', title: 'وام تحصیلی', desc: 'از طریق بانک' },
                    ].map((m, i) => (
                      <div key={i} className={`pay-card ${payMethod === i ? 'selected' : ''}`} onClick={() => setPayMethod(i)}>
                        <span className="pi2">{m.icon}</span>
                        <h4>{m.title}</h4>
                        <p>{m.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, background: 'var(--green-bg)', border: '1px solid #86efac', borderRadius: 10, padding: '14px 18px' }}>
                    <span style={{ fontSize: 16, flexShrink: 0 }}>🛡️</span>
                    <p style={{ fontSize: 12, color: 'var(--green)', lineHeight: 1.7, fontWeight: 500 }}>پرداخت شما از طریق درگاه امن بانکی انجام می‌شود. اطلاعات کارت بانکی شما ذخیره نمی‌شود.</p>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5 */}
            {step === 5 && (
              <div className="form-step">
                <div className="success-screen">
                  <div className="success-icon">🎉</div>
                  <h2>ثبت‌نام شما با موفقیت انجام شد!</h2>
                  <p>تبریک! درخواست ثبت‌نام شما دریافت شد. تیم مشاوره ما ظرف ۲۴ ساعت آینده با شما تماس خواهد گرفت.</p>
                  <div className="success-details">
                    <div className="sd-row"><span className="k">کد پیگیری</span><span className="v" style={{ color: 'var(--gold)', fontSize: 15 }}>MA-۱۴۰۴-۸۷۶۵</span></div>
                    <div className="sd-row"><span className="k">رشته انتخابی</span><span className="v">{courseOptions.find(c => c.value === selectedCourse)?.name || 'برنامه‌نویسی وب'}</span></div>
                    <div className="sd-row"><span className="k">ترم شروع</span><span className="v">مهر ۱۴۰۴</span></div>
                    <div className="sd-row"><span className="k">وضعیت</span><span className="v" style={{ color: 'var(--green)' }}>در انتظار تأیید</span></div>
                  </div>
                  <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
                    <Link to="/" style={{ background: 'var(--navy)', color: 'white', padding: '13px 28px', borderRadius: 9, textDecoration: 'none', fontSize: 14, fontWeight: 700 }}>بازگشت به خانه</Link>
                    <Link to="/courses" style={{ border: '1.5px solid var(--light-gray)', color: 'var(--navy)', padding: '12px 24px', borderRadius: 9, textDecoration: 'none', fontSize: 14, fontWeight: 600 }}>مشاهده رشته‌ها</Link>
                  </div>
                </div>
              </div>
            )}

            {/* Nav Buttons */}
            {step <= 4 && (
              <div className="form-nav">
                <button className="btn-prev" onClick={prevStep} style={{ visibility: step === 1 ? 'hidden' : 'visible' }}>← مرحله قبل</button>
                <span style={{ fontSize: 12, color: 'var(--gray)' }}>مرحله {toPersian(step)} از ۴</span>
                {step < 4 ? (
                  <button className="btn-next" onClick={nextStep}>مرحله بعد ←</button>
                ) : (
                  <button className="btn-submit" onClick={submitForm}>✅ تأیید و ثبت‌نام نهایی</button>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="sidebar">
          <div className="side-box">
            <div className="side-hdr"><span>✨ چرا ما را انتخاب کنید؟</span></div>
            <div className="side-body">
              <div className="help-list">
                {[
                  { icon: '🎓', title: 'مدرک معتبر', desc: 'تأیید شده توسط وزارت علوم و سازمان فنی‌وحرفه‌ای' },
                  { icon: '💼', title: 'ضمانت اشتغال', desc: '۹۲٪ فارغ‌التحصیلان ما در ۳ ماه اول شغل پیدا می‌کنند' },
                  { icon: '💳', title: 'پرداخت اقساطی', desc: 'بدون بهره، تا ۱۲ ماه اقساط راحت' },
                  { icon: '🔄', title: 'بازگشت شهریه', desc: 'تا ۲ هفته اول امکان انصراف و بازگشت کامل شهریه' },
                ].map((h, i) => (
                  <div className="help-item" key={i}>
                    <div className="hi-icon">{h.icon}</div>
                    <div className="hi-text"><h5>{h.title}</h5><p>{h.desc}</p></div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="side-box">
            <div className="side-hdr"><span>🛡️ اطمینان‌ها</span></div>
            <div className="side-body">
              <div className="trust-badges">
                {[
                  { icon: '🏛️', text: 'تأیید وزارت علوم' },
                  { icon: '🔒', text: 'پرداخت امن' },
                  { icon: '↩️', text: 'ضمانت بازگشت' },
                  { icon: '⭐', text: 'رتبه اول کیفیت' },
                ].map((t, i) => (
                  <div className="trust-item" key={i}><span className="ti">{t.icon}</span><p>{t.text}</p></div>
                ))}
              </div>
            </div>
          </div>

          <div className="side-box">
            <div className="side-hdr"><span>📞 نیاز به کمک دارید؟</span></div>
            <div className="side-body">
              <div className="contact-mini">
                <div className="cm-item"><span className="ci">📞</span><div><a href="tel:02112345678">۰۲۱-۱۲۳۴۵۶۷۸</a><br /><small style={{ fontSize: 11 }}>شنبه تا چهارشنبه ۸–۱۷</small></div></div>
                <div className="cm-item"><span className="ci">✉️</span><div><a href="mailto:info@academy.ir">info@academy.ir</a></div></div>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <footer style={{ background: '#070f1e', padding: '30px 5%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16, color: 'rgba(255,255,255,0.5)', fontSize: 12 }}>
        <span>© ۱۴۰۴ مدرسه عالی مهارتی ایران — تمامی حقوق محفوظ است</span>
        <span>طراحی شده توسط طاها نصراللهی و تارا افشین مقدم</span>
      </footer>

      <style>{`
        .hero-inner { display: flex; align-items: center; justify-content: space-between; gap: 40px; position: relative; z-index: 1; }
        .hero-text h1 { color: white; font-size: clamp(1.6rem, 3vw, 2.4rem); font-weight: 900; margin-bottom: 10px; }
        .hero-text h1 em { color: var(--gold); font-style: normal; }
        .hero-text p { color: rgba(255,255,255,0.65); font-size: 14px; line-height: 1.8; }
        .hero-perks { display: flex; gap: 20px; flex-wrap: wrap; }
        .perk { display: flex; align-items: center; gap: 8px; color: rgba(255,255,255,0.8); font-size: 13px; }
        .perk .pi { font-size: 16px; }
        .stepper-wrap { background: white; border-bottom: 1px solid var(--light-gray); padding: 0 5%; position: sticky; top: 72px; z-index: 90; box-shadow: 0 2px 12px rgba(0,0,0,0.04); }
        .stepper { display: flex; align-items: center; padding: 20px 0; max-width: 680px; margin: 0 auto; }
        .step { display: flex; flex-direction: column; align-items: center; gap: 6px; flex: 1; position: relative; }
        .step:not(:last-child)::after { content: ''; position: absolute; top: 18px; left: -50%; width: 100%; height: 2px; background: var(--light-gray); z-index: 0; transition: background 0.4s; }
        .step.done:not(:last-child)::after, .step.active:not(:last-child)::after { background: var(--gold); }
        .step-circle { width: 36px; height: 36px; border-radius: 50%; border: 2px solid var(--light-gray); background: white; display: flex; align-items: center; justify-content: center; font-size: 13px; font-weight: 700; color: var(--gray); position: relative; z-index: 1; transition: all 0.3s; }
        .step.active .step-circle { border-color: var(--gold); background: var(--gold); color: var(--navy); box-shadow: 0 0 0 4px rgba(212,160,23,0.15); }
        .step.done .step-circle { border-color: var(--green); background: var(--green); color: white; }
        .step-label { font-size: 11px; color: var(--gray); font-weight: 500; text-align: center; white-space: nowrap; }
        .step.active .step-label { color: var(--navy); font-weight: 700; }
        .step.done .step-label { color: var(--green); }
        .main-wrap { padding: 48px 5% 80px; display: grid; grid-template-columns: 1fr 340px; gap: 40px; align-items: start; max-width: 1200px; margin: 0 auto; }
        .form-card { background: white; border-radius: 20px; border: 1px solid var(--light-gray); overflow: hidden; box-shadow: 0 8px 40px rgba(11,31,58,0.07); }
        .form-card-header { padding: 28px 36px 24px; border-bottom: 1px solid var(--light-gray); display: flex; align-items: center; gap: 14px; }
        .fch-icon { width: 48px; height: 48px; background: var(--navy); border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 22px; flex-shrink: 0; }
        .fch-text h2 { font-size: 17px; font-weight: 800; color: var(--navy); }
        .fch-text p { font-size: 13px; color: var(--gray); margin-top: 3px; }
        .form-step { display: block; }
        .form-row { display: grid; grid-template-columns: 1fr 1fr; gap: 16px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 13px; font-weight: 600; color: var(--navy); margin-bottom: 8px; }
        .form-group label .req { color: var(--red); }
        .field-hint { font-size: 11px; color: var(--gray); margin-top: 5px; }
        .course-picker { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px; }
        .cp-item { border: 1.5px solid var(--light-gray); border-radius: 12px; padding: 14px 16px; cursor: pointer; transition: all 0.2s; background: var(--light); position: relative; }
        .cp-item:hover { border-color: var(--navy); background: white; }
        .cp-item.selected { border-color: var(--gold); background: rgba(212,160,23,0.06); }
        .cp-check { width: 18px; height: 18px; border: 2px solid var(--light-gray); border-radius: 50%; position: absolute; top: 14px; left: 14px; transition: all 0.2s; background: white; display: flex; align-items: center; justify-content: center; }
        .cp-item.selected .cp-check { border-color: var(--gold); background: var(--gold); }
        .cp-item.selected .cp-check::after { content: '✓'; font-size: 10px; color: var(--navy); font-weight: 900; }
        .cp-icon { font-size: 1.6rem; margin-bottom: 8px; display: block; }
        .cp-name { font-size: 13px; font-weight: 700; color: var(--navy); margin-bottom: 3px; }
        .cp-sub { font-size: 11px; color: var(--gray); }
        .cp-badge { display: inline-block; font-size: 10px; font-weight: 700; padding: 2px 8px; border-radius: 10px; margin-top: 6px; }
        .time-slots { display: flex; gap: 10px; flex-wrap: wrap; margin-bottom: 20px; }
        .ts-btn { padding: 10px 20px; border-radius: 8px; border: 1.5px solid var(--light-gray); background: var(--light); font-family: 'Vazirmatn', sans-serif; font-size: 13px; font-weight: 500; color: var(--gray); cursor: pointer; transition: all 0.2s; }
        .ts-btn:hover { border-color: var(--navy); color: var(--navy); }
        .ts-btn.selected { background: var(--navy); color: var(--gold); border-color: var(--navy); }
        .pay-methods { display: flex; gap: 12px; margin-bottom: 24px; flex-wrap: wrap; }
        .pay-card { flex: 1; min-width: 130px; border: 1.5px solid var(--light-gray); border-radius: 12px; padding: 16px; text-align: center; cursor: pointer; transition: all 0.2s; background: var(--light); }
        .pay-card:hover { border-color: var(--navy); background: white; }
        .pay-card.selected { border-color: var(--gold); background: rgba(212,160,23,0.06); }
        .pay-card .pi2 { font-size: 1.8rem; margin-bottom: 8px; display: block; }
        .pay-card h4 { font-size: 12px; font-weight: 700; color: var(--navy); margin-bottom: 3px; }
        .pay-card p { font-size: 10px; color: var(--gray); }
        .price-summary { background: var(--light); border-radius: 12px; padding: 20px; border: 1px solid var(--light-gray); margin-bottom: 20px; }
        .ps-row { display: flex; justify-content: space-between; align-items: center; padding: 8px 0; font-size: 13px; border-bottom: 1px solid var(--light-gray); }
        .ps-row:last-child { border-bottom: none; font-weight: 800; font-size: 15px; color: var(--navy); padding-top: 12px; }
        .ps-row .label { color: var(--gray); }
        .ps-row .value { color: var(--navy); font-weight: 600; }
        .ps-row.total .value { color: var(--gold); font-size: 1.1rem; }
        .success-screen { padding: 60px 36px; text-align: center; }
        .success-icon { width: 90px; height: 90px; border-radius: 50%; background: var(--green-bg); border: 3px solid var(--green); margin: 0 auto 24px; display: flex; align-items: center; justify-content: center; font-size: 36px; }
        .success-screen h2 { font-size: 1.5rem; font-weight: 900; color: var(--navy); margin-bottom: 12px; }
        .success-screen p { color: var(--gray); font-size: 14px; line-height: 1.8; margin-bottom: 32px; max-width: 400px; margin-left: auto; margin-right: auto; }
        .success-details { background: var(--light); border-radius: 12px; padding: 20px; text-align: right; margin-bottom: 28px; display: inline-block; width: 100%; max-width: 360px; }
        .sd-row { display: flex; justify-content: space-between; padding: 8px 0; font-size: 13px; border-bottom: 1px solid var(--light-gray); }
        .sd-row:last-child { border-bottom: none; }
        .sd-row .k { color: var(--gray); }
        .sd-row .v { color: var(--navy); font-weight: 600; }
        .form-nav { display: flex; justify-content: space-between; align-items: center; padding: 20px 36px 28px; border-top: 1px solid var(--light-gray); }
        .btn-next { background: var(--navy); color: white; border: none; padding: 13px 32px; border-radius: 9px; font-family: 'Vazirmatn', sans-serif; font-size: 14px; font-weight: 700; cursor: pointer; transition: all 0.2s; display: flex; align-items: center; gap: 8px; }
        .btn-next:hover { background: var(--gold); color: var(--navy); }
        .btn-prev { background: transparent; color: var(--gray); border: 1.5px solid var(--light-gray); padding: 12px 24px; border-radius: 9px; font-family: 'Vazirmatn', sans-serif; font-size: 14px; font-weight: 500; cursor: pointer; transition: all 0.2s; }
        .btn-prev:hover { border-color: var(--navy); color: var(--navy); }
        .btn-submit { background: linear-gradient(135deg, var(--gold), #c8920c); color: var(--navy); border: none; padding: 14px 36px; border-radius: 9px; font-family: 'Vazirmatn', sans-serif; font-size: 15px; font-weight: 800; cursor: pointer; transition: all 0.2s; box-shadow: 0 4px 20px rgba(212,160,23,0.35); }
        .btn-submit:hover { transform: translateY(-1px); box-shadow: 0 8px 28px rgba(212,160,23,0.45); }
        .sidebar { display: flex; flex-direction: column; gap: 20px; }
        .side-box { background: white; border-radius: 14px; border: 1px solid var(--light-gray); overflow: hidden; }
        .side-hdr { background: var(--navy); padding: 14px 20px; }
        .side-hdr span { color: white; font-size: 13px; font-weight: 700; }
        .side-body { padding: 18px 20px; }
        .help-list { display: flex; flex-direction: column; gap: 14px; }
        .help-item { display: flex; gap: 12px; align-items: flex-start; }
        .hi-icon { width: 36px; height: 36px; border-radius: 9px; background: rgba(212,160,23,0.12); display: flex; align-items: center; justify-content: center; font-size: 16px; flex-shrink: 0; }
        .hi-text h5 { font-size: 13px; font-weight: 700; color: var(--navy); margin-bottom: 3px; }
        .hi-text p { font-size: 12px; color: var(--gray); line-height: 1.6; }
        .trust-badges { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
        .trust-item { text-align: center; padding: 14px 8px; background: var(--light); border-radius: 10px; border: 1px solid var(--light-gray); }
        .trust-item .ti { font-size: 1.4rem; margin-bottom: 6px; display: block; }
        .trust-item p { font-size: 11px; color: var(--gray); line-height: 1.5; }
        .contact-mini { display: flex; flex-direction: column; gap: 10px; }
        .cm-item { display: flex; align-items: center; gap: 10px; font-size: 13px; color: var(--gray); }
        .cm-item .ci { font-size: 16px; }
        .cm-item a { color: var(--gold); text-decoration: none; font-weight: 600; }
        @media (max-width: 1024px) { .main-wrap { grid-template-columns: 1fr; } }
        @media (max-width: 768px) { .form-row { grid-template-columns: 1fr; } .course-picker { grid-template-columns: 1fr; } .hero-perks { gap: 12px; } }
      `}</style>
    </div>
  )
}
