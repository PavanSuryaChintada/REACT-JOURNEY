const element = (
  <div nameClass='main-bg'>
    <h1 nameClass='top-head'>Super Over League</h1>
    <div nameClass='pics-div'>
      <img
        src='https://assets.ccbp.in/frontend/react-js/rcb-img.png'
        nameClass='img-size'
      />
      <img
        src='https://assets.ccbp.in/frontend/react-js/csk-img.png'
        nameClass='img-size'
      />
    </div>
  </div>
)

ReactDOM.render(element, document.getElementById('root'))
