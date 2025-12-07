import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom'
import './CityPage.css'
import istanbulImg from '../assets/istanbul.png'
import cityBg from '../assets/city-bg.png'
import { HeaderModule } from '../components/modules/Header.module'

const relatedCities = [
  { name: 'London, UK' },
  { name: 'Tokyo, Japan' },
  { name: 'Dubai, UAE' },
]

const places = [
  { id: 1, img: istanbulImg },
  { id: 2, img: istanbulImg },
]

export default function CityPage() {
  const { cityName } = useParams()

  return (
    <div className="cityPage">
      <div 
        className="cityHero"
        style={{
          background: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.3)), url(${cityBg}) center/cover no-repeat`
        }}

        
      >
        <div className="cityHeroInner">
          <HeaderModule />
          
          <h1 className="cityTitle"> Paris, France</h1>

          <div className="cityContent">
            <div className="placesSection">
              <h2 className="placesTitle">Interesting Place</h2>
              
              <div className="placesSlider">
                {places.map((place) => (
                  <div key={place.id} className="placeCard">
                    <img src={place.img} alt="Place" className="placeImg" />
                  </div>
                ))}
              </div>

              <div className="sliderDots">
                <span className="dot active"></span>
                <span className="dot"></span>
                <span className="dot"></span>
              </div>

              <button className="buyBtn">buy</button>
            </div>

            <div className="relatedCities">
              {relatedCities.map((city, idx) => (
                <Link 
                  key={idx} 
                  to={`/city/${city.name.split(',')[0].toLowerCase()}`}
                  className="relatedCard"
                >
                  <img src={istanbulImg} alt={city.name} className="relatedImg" />
                  <div className="relatedInfo">
                    <h3 className="relatedTitle">{city.name}</h3>
                    <div className="relatedTags">
                      <span>Flights</span>
                      <span>Hotels</span>
                      <span>Resorts</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
