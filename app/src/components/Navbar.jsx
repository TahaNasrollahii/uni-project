import { NavLink, Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <div className="logo-icon">م</div>
        <div className="logo-text">
          مدرسه عالی مهارتی ایران
          <span>Iranian Skill Academy</span>
        </div>
      </Link>
      <ul className="nav-links">
        <li><NavLink to="/" end>خانه</NavLink></li>
        <li><NavLink to="/courses">رشته‌ها</NavLink></li>
        <li><NavLink to="/teachers">اساتید</NavLink></li>
        <li><NavLink to="/news">اخبار</NavLink></li>
        <li><NavLink to="/about">درباره ما</NavLink></li>
        <li><NavLink to="/contact">تماس</NavLink></li>
      </ul>
      <Link to="/register" className="nav-btn">ثبت‌نام</Link>
    </nav>
  )
}
