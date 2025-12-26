import { useState } from 'react'
import s from './index.module.css'

export function Header() {
	const [open, setOpen] = useState(false)

	return (
		<header className={s.root}>
			<img src='logo.svg' alt='logo' className={s.logo} />

			<button className={s.burger} onClick={() => setOpen(!open)}>
				<span />
				<span />
				<span />
			</button>

			<nav className={`${s.nav} ${open ? s.open : ''}`}>
				<ul className={s.list}>
					<li>
						<a href='#' className={s.link}>
							Как это работает
						</a>
					</li>
					<li>
						<a href='#' className={s.link}>
							Цена
						</a>
					</li>
					<li>
						<a href='#' className={s.link}>
							Отзывы
						</a>
					</li>
					<li>
						<a href='#' className={s.link}>
							Контакты
						</a>
					</li>
				</ul>
			</nav>

			<div className={s.contacts}>
				<div className={s.socials}>
					<img src='whatsapp.svg' alt='whatsapp' />
					<img src='tg.svg' alt='telegram' />
				</div>
				<h3 className={s.number}>+7 495 118-32-82</h3>
			</div>
		</header>
	)
}
