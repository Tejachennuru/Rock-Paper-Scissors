import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'
import './index.css'

const RulesPopup = () => (
  <div className="popup-container">
    <Popup
      modal
      trigger={
        <button type="button" className="rules-btn">
          Rules
        </button>
      }
    >
      {close => (
        <div className="rules-popup">
          <button type="button" className="close-btn" onClick={() => close()}>
            ✕
          </button>
          <img
            src="https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rules-image.png"
            alt="rules"
            className="rules-img"
          />
        </div>
      )}
    </Popup>
  </div>
)

export default RulesPopup
