import "./App.css"
import { useState } from "react"
import Home from "./Pages/Home"
import { ThemeContext } from "./Contexts/ThemeContext"

export default function App() {

	const [ theme, setTheme ] = useState( "dark" )

	return (
		<ThemeContext.Provider value={ [ theme, setTheme ] }>
			<Home />
		</ThemeContext.Provider>
	)
}
