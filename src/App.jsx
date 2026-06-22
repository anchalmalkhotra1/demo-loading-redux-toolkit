import React from 'react'
import { Provider } from 'react-redux'
import Store from './components/Store'
import Main from './components/Main'

const App = () => {
  return (
    <Provider store={Store}>
      <Main />
    </Provider>
  )
}

export default App