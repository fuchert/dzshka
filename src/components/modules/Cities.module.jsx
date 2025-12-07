import styles from './Cities.module.css'
import { Link } from 'react-router-dom'
import istanbulImg from '../../assets/istanbul.png'

const cities = [
  { name: 'Istanbul, Turkey' },
  { name: 'Sydney, Australia' },
  { name: 'Baku, Azerbaijan' },
  { name: 'Malé, Maldives' },
  { name: 'Paris, France' },
  { name: 'New York, US' },
  { name: 'Saint Petersburg, Russia' },
  { name: 'Sydney, Australia' },
  { name: 'Baku, Azerbaijan' },
  { name: 'Malé, Maldives' },
  { name: 'Paris, France' },
  { name: 'New York, US' },
  { name: 'London, UK' },
  { name: 'Tokyo, Japan' },
  { name: 'Dubai, UAE' },
]

export const CitiesModule = () => {
  return (
    <section className={styles.cities}>
      <div className="container">
        <div className={styles.grid}>
          {cities.map((city, idx) => (
            <Link 
              key={idx} 
              to={`/city/${city.name.split(',')[0].toLowerCase()}`}
              className={styles.card}
            >
              <img src={istanbulImg} alt={city.name} className={styles.cardImg} />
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
