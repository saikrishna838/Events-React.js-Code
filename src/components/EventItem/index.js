// Write your code here
import './index.css'

const EventItem = props => {
  const {eventDetails, updateActiveStatus} = props
  const {imageUrl, name, location, registrationStatus} = eventDetails

  const onClickEvent = () => {
    updateActiveStatus(registrationStatus)
  }

  return (
    <li className="event-item">
      <button type="button" onClick={onClickEvent} className="event-button">
        <img src={imageUrl} alt="event" className="event-img" />
      </button>
      <p>{name}</p>
      <p>{location}</p>
    </li>
  )
}

export default EventItem
