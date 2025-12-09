import styles from './LandingPage.module.css'
import { HeaderModule } from '../components/modules/Header.module'
import { HeroSection } from '../components/modules/HeroSection'

export default function LandingPage() {
    return (
        <div className="landingPage">
            <div style={{ position: 'relative' }}>
                <HeaderModule />
                <HeroSection />
            </div>

            <div className="container">
                <div className={styles.citiesHeader}>
                    <div className={styles.headerText}>
                        <h2 className={styles.title}>Plan your perfect trip</h2>
                        <p className={styles.subtitle}>Search Flights & Places Hire to our most popular destinations</p>
                    </div>
                    <button className={styles.seeMoreBtn}>See more places</button>
                </div>
            </div>
        </div>
    )
}
