import { Button } from '../../atoms/button/Button'
import { HeroNavbar } from '../../components/hero-navbar/HeroNavbar'
import s from './index.module.css'

export function Hero() {
	return (
		<div className={s.root}>
			<div className={s.wrapper}>
				<div className={s.content}>
					<h1 className={s.title}>
						<span style={{ color: '#FF6600' }}>Лидогенерация</span>
						<br />
						для бизнеса
					</h1>
					<h3 className={s.subtitle}>
						<span>
							Покупайте только целевые лиды
							<br /> по фиксированной цене от 300 ₽
						</span>
						<img src='face.svg' alt='' />
					</h3>
					<div className={s.button}>
						<Button>Выбрать пакет лидов</Button>
					</div>
				</div>
				<img src='hero.png' alt='' />
			</div>
			<HeroNavbar />
		</div>
	)
}
