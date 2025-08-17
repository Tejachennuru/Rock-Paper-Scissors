import {useState} from 'react'
import RulesPopup from '../RulesPopup'
import './index.css'

const Game = ({choicesList, updateScore}) => {
  const [isPlaying, setIsPlaying] = useState(true)
  const [userChoice, setUserChoice] = useState(null)
  const [opponentChoice, setOpponentChoice] = useState(null)
  const [result, setResult] = useState('')

  const getResult = (userId, opponentId) => {
    if (userId === opponentId) {
      return 'IT IS DRAW'
    }
    if (
      (userId === 'PAPER' && opponentId === 'ROCK') ||
      (userId === 'SCISSORS' && opponentId === 'PAPER') ||
      (userId === 'ROCK' && opponentId === 'SCISSORS')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  const onClickChoice = id => {
    const opponent = choicesList[Math.floor(Math.random() * choicesList.length)]
    const user = choicesList.find(each => each.id === id)
    const gameResult = getResult(id, opponent.id)

    setUserChoice(user)
    setOpponentChoice(opponent)
    setResult(gameResult)
    setIsPlaying(false)
    updateScore(gameResult)
  }

  const onPlayAgain = () => {
    setIsPlaying(true)
  }

  const renderGameView = () => (
    <div className="choices-container">
      {choicesList.map(each => (
        <button
          key={each.id}
          type="button"
          data-testid={`${each.id.toLowerCase()}Button`}
          className="choice-btn"
          onClick={() => onClickChoice(each.id)}
        >
          <img src={each.imageUrl} alt={each.id} className="choice-img" />
        </button>
      ))}
    </div>
  )

  const renderResultsView = () => (
    <div className="results-container">
      <div className="choice-display">
        <p className="choice-label">YOU</p>
        <img
          src={userChoice.imageUrl}
          alt="your choice"
          className="result-img"
        />
      </div>
      <div className="choice-display">
        <p className="choice-label">OPPONENT</p>
        <img
          src={opponentChoice.imageUrl}
          alt="opponent choice"
          className="result-img"
        />
      </div>
      <div className="result-text-container">
        <p className="result-text">{result}</p>
        <button type="button" className="play-again-btn" onClick={onPlayAgain}>
          PLAY AGAIN
        </button>
      </div>
    </div>
  )

  return (
    <div className="game-container">
      {isPlaying ? renderGameView() : renderResultsView()}
      <RulesPopup />
    </div>
  )
}

export default Game
