import {Component} from 'react'
import Game from './components/Game'
import './App.css'

const choicesList = [
  {
    id: 'ROCK',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/rock-image.png',
  },
  {
    id: 'SCISSORS',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/scissor-image.png',
  },
  {
    id: 'PAPER',
    imageUrl:
      'https://assets.ccbp.in/frontend/react-js/rock-paper-scissor/paper-image.png',
  },
]

class App extends Component {
  state = {score: 0}

  updateScore = result => {
    this.setState(prevState => {
      if (result === 'YOU WON') {
        return {score: prevState.score + 1}
      }
      if (result === 'YOU LOSE') {
        return {score: prevState.score - 1}
      }
      return {score: prevState.score}
    })
  }

  render() {
    const {score} = this.state
    return (
      <div className="app-container">
        <div className="score-card">
          <h1 className="main-heading">Rock Paper Scissors</h1>
          <div className="score-box">
            <p className="score-label">Score</p>
            <p className="score-value">{score}</p>
          </div>
        </div>
        <Game choicesList={choicesList} updateScore={this.updateScore} />
      </div>
    )
  }
}

export default App
