import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div className="footer-col">
          <h5>مدرسه عالی مهارتی ایران</h5>
          <p style={{ fontSize: 13, lineHeight: 1.8, color: 'rgba(255,255,255,0.4)' }}>
            پیشرو در آموزش مهارت‌های فنی و حرفه‌ای در ایران. تعهد ما: دانش‌آموختگانی آماده برای بازار کار.
          </p>
        </div>
        <div className="footer-col">
          <h5>دوره‌ها</h5>
          <ul>
            <li><Link to="/courses">فناوری اطلاعات</Link></li>
            <li><Link to="/courses">مهندسی صنعت</Link></li>
            <li><Link to="/courses">طراحی و هنر</Link></li>
            <li><Link to="/courses">کسب‌وکار</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>مدرسه</h5>
          <ul>
            <li><Link to="/about">درباره ما</Link></li>
            <li><Link to="/teachers">اساتید</Link></li>
            <li><Link to="/courses">امکانات</Link></li>
            <li><Link to="/news">اخبار</Link></li>
          </ul>
        </div>
        <div className="footer-col">
          <h5>تماس</h5>
          <ul>
            <li><a href="tel:02112345678">۰۲۱-۱۲۳۴۵۶۷۸</a></li>
            <li><a href="mailto:info@academy.ir">info@academy.ir</a></li>
            <li><span>تهران، خیابان ولیعصر</span></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© ۱۴۰۴ مدرسه عالی مهارتی ایران — تمامی حقوق محفوظ است</span>
        <span>طراحی شده توسط طاها نصراللهی و تارا افشین مقدم</span>
      </div>
    </footer>
  )
}
