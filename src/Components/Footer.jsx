import { useContext } from "react"
import { ThemeContext } from "../Contexts/ThemeContext"

export default function Footer() {

	const [ theme, setTheme ] = useContext( ThemeContext )

	return (
		<footer>
			<select
				defaultValue={ theme }
				onChange={ e => setTheme( e.target.value ) }
			>
				<option value="dark">Dark</option>
				<option value="light">Light</option>
			</select>
		</footer>
	)
}
