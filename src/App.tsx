import './App.css'
import Button from './Button'
import TextInput from './TextInput'
import { useState} from "react";

function App() {

  const [value, setValue] = useState("")


  const textChange = (text: string) => {
      setValue(text)
  }
  const click = () => {
      console.log(`Submitting : ${value}`);
  }
 
  return (
    <>
      <TextInput value={value} onChange={textChange}/>
      <Button variant="primary" onClick={click}> <p>Test</p> </Button>
    </>
  )
}

export default App
