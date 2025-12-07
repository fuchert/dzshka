import styles from './Header.module.css'
import { Link } from 'react-router-dom'
import airplaneIcon from '../../assets/airplane.svg'
import bedIcon from '../../assets/ion_bed.svg'
import logoImg from '../../assets/Logo.svg'

export const HeaderModule = () => {
  return (
    <header className={styles.header}>
      <div className="container">
        <div className={styles.headerInner}>
          <div className={styles.leftNav}>
            <Link to="/flights" className={styles.navLink}>
              <img src={airplaneIcon} alt="" className={styles.icon} />
              Find Flight
            </Link>
            <Link to="/stays" className={styles.navLink}>
              <img src={bedIcon} alt="" className={styles.icon} />
              Find Stays
            </Link>
          </div>

          <Link to="/" className={styles.logoLink}>
            <img src={logoImg} alt="Globe" className={styles.logo} />
          </Link>

          <div className={styles.rightNav}>
            <Link to="/login" className={styles.loginBtn}>Login</Link>
            <Link to="/signup" className={styles.signupBtn}>Sign up</Link>
          </div>
        </div>
      </div>
    </header>
  )
}
