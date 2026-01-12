
import { useState } from "react"

export default function App(){

  // const [cantor, setCantor] = useState ('Roberto Carlos')
  // const mudarCantor = () => {
  //   setCantor("Mariah Carey")
  const [like, setLike] = useState (0)
  const somarLike = () => {
    setLike( like + 1 ) 
  } 
  
  const descurtir = () => {
    setLike( like - 1 )
  }

  

	return(
		<>
			{/* <h1>{cantor}</h1>
      <button onClick={mudarCantor}>Mudar cantor</button> */}
      <h2> Instagram </h2>
      <img src="https://www.shutterstock.com/shutterstock/photos/2602699613/display_1500/stock-photo-sunset-at-jacar-beach-in-joao-pessoa-brazil-2602699613.jpg" alt="imagem" width={270} height={400}/>

      <h3><span>&#10084;</span>{like}</h3>
      
      <button onClick={somarLike}>Curtir</button>

      <button onClick={descurtir}>Descurtir</button>
		</>
	)
}
