import styles from './Hero2.module.css'
import travelBg from '../../assets/travel-bg.png' 
import airplaneIcon from '../../assets/airplane.svg'
import bedIcon from '../../assets/ion_bed.svg'
import paperPlaneIcon from '../../assets/PaperPlane.svg'

export const HeroSection = () => {
  return (
    <section 
      className={styles.heroSection} 
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.1)), url(${travelBg})` }}
    >
      
      <div className={styles.heroContent}>
        <h2 className={styles.subTitle}>Helping Others</h2>
        <h1 className={styles.mainTitle}>LIVE & TRAVEL</h1>
        <p className={styles.description}>Special offers to suit your plan</p>
      </div>

      <div className={styles.searchCard}>
        
        <div className={styles.tabs}>
           <button className={`${styles.tab} ${styles.active}`}>
             <img src={airplaneIcon} alt="flights" /> Flights
           </button>
           <button className={styles.tab}>
             <img src={bedIcon} alt="stays" /> Stays
           </button>
        </div>

        <div className={styles.inputsGrid}>
          <div className={styles.inputGroup}>
            <label>From - To</label>
            <input type="text" placeholder="Lahore - Karachi" />
          </div>
          
          <div className={styles.inputGroup}>
            <label>Trip</label>
            <select className={styles.selectInput}>
                <option>Return</option>
                <option>One Way</option>
            </select>
          </div>
          
          <div className={styles.inputGroup}>
            <label>Depart - Return</label>
            <input type="text" placeholder="07 Nov 22 - 13 Nov 22" />
          </div>
          
          <div className={styles.inputGroup}>
            <label>Passenger - Class</label>
            <input type="text" placeholder="1 Passenger, Economy" />
          </div>
        </div>

        <div className={styles.cardFooter}>
          <button className={styles.promoBtn}>+ Add Promo Code</button>
          <button className={styles.showFlightsBtn}>
            <img src={paperPlaneIcon}/> Show Flights
          </button>
        </div>

      </div>
    </section>
  )
}