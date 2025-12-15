// Write your code here
import './index.css'

const registrationStatusViews = {
  INITIAL: 'INITIAL',
  YET_TO_REGISTER: 'YET_TO_REGISTER',
  REGISTERED: 'REGISTERED',
  REGISTRATIONS_CLOSED: 'REGISTRATIONS_CLOSED',
}

const ActiveEventRegistrationDetails = props => {
  const {status} = props

  const renderYetToRegister = () => (
    <div className="status-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-register-img.png"
        alt="yet to register"
      />
      <p>
        A live performance brings so much to your relationship with dance. Seeing
        dance live can often make you fall totally in love with this beautiful art
        form.
      </p>
      <button type="button">Register Here</button>
    </div>
  )

  const renderRegistered = () => (
    <div className="status-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-regestered-img.png"
        alt="registered"
      />
      <h1>You have already registered for the event</h1>
    </div>
  )

  const renderRegistrationsClosed = () => (
    <div className="status-view">
      <img
        src="https://assets.ccbp.in/frontend/react-js/events-registrations-closed-img.png"
        alt="registrations closed"
      />
      <h1>Registrations Are Closed Now!</h1>
      <p>Stay tuned. We will reopen the registrations soon!</p>
    </div>
  )

  const renderInitial = () => (
    <p>Click on an event, to view its registration details</p>
  )

  switch (status) {
    case registrationStatusViews.YET_TO_REGISTER:
      return renderYetToRegister()
    case registrationStatusViews.REGISTERED:
      return renderRegistered()
    case registrationStatusViews.REGISTRATIONS_CLOSED:
      return renderRegistrationsClosed()
    default:
      return renderInitial()
  }
}

export default ActiveEventRegistrationDetails
