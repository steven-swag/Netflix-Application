import './index.css'
import Header from '../Header'

const MovieDetails = props => {
  const {movieDetails} = props

  const {
    title,
    adult,
    runtime,
    releaseDate,
    overview,
    posterPath,
  } = movieDetails

  // Convert runtime
  const hours = Math.floor(runtime / 60)
  const minutes = runtime % 60

  // Extract year
  const year = new Date(releaseDate).getFullYear()

  return (
    <div
      className="sm-devices sample-height"
      style={{
        backgroundImage: `
          linear-gradient(
            180deg,
            rgba(0, 0, 0, 0) 0%,
            rgba(24, 24, 24, 0.55) 38%,
            #181818 93%
          ),
          url(${posterPath})
        `,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        minHeight: '605px',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <Header />

      <div className="heading-container movie-info-content-container-sm-devices">
        <h1 className="home-poster-title">{title}</h1>

        <div className="runtime-container">
          <p className="movie-info-hrs-min">
            {hours}h {minutes}m
          </p>

          <p className="movie-info-a-ua">{adult ? 'A' : 'U/A'}</p>

          <p className="movie-info-year">{year}</p>
        </div>

        <p className="home-poster-overview">{overview}</p>

        <button className="home-poster-play-btn" type="button">
          Play
        </button>
      </div>
    </div>
  )
}

export default MovieDetails
