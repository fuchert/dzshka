import styles from './Hero.module.css'
import { Link } from 'react-router-dom'
import istanbulImg from '../../assets/istanbul.png'
import bakuImg from '../../assets/baku.png'
import sydneyImg from '../../assets/sydney.png'

const topCities = [
  { name: 'Istanbul, Turkey', img: istanbulImg },
  { name: 'Sydney, Australia', img: sydneyImg },
  { name: 'Baku, Azerbaijan', img: bakuImg },
]

export const HeroModule = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.heroContent}>
        <h1 className={styles.title}>Plan your perfect trip</h1>
        <p className={styles.subtitle}>
          Search Flights & Places Hire to our most popular destinations
        </p>
      </div>

      <div className="container">
        <div className={styles.cards}>
          {topCities.map((city, idx) => (
            <Link 
              key={idx} 
              to={`/city/${city.name.split(',')[0].toLowerCase()}`}
              className={styles.card}
            >
              <img src={city.img} alt={city.name} className={styles.cardImg} />
              <div className={styles.cardInfo}>
                <h3 className={styles.cardTitle}>{city.name}</h3>
                <div className={styles.tags}>
                  <span>Flights</span>
                  <span>Hotels</span>
                  <span>Resorts</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
