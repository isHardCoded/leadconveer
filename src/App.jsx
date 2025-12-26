import { Header } from './components/header/Header'
import s from './App.module.css'
import { Hero } from './blocks/hero/Hero'

export function App() {
	return (
		<>
			<div className={s.heroWrapper}>
				<Header />
				<div className={s.container}>
					<Hero />
				</div>
			</div>
			<main>123</main>
		</>
	)
}
