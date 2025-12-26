import s from './index.module.css'
import { useMemo } from 'react'

export function Button({
	children,
	appearance = 'primary',
	disabled = false,
	onClick,
	type = 'button',
	href,
	className,
}) {
	const buttonClassName = useMemo(() => {
		const classes = [s.root, s[appearance], className].filter(Boolean)

		return classes.join(' ')
	}, [appearance, className])

	if (href) {
		return (
			<a
				href={href}
				className={buttonClassName}
				onClick={onClick}
				aria-disabled={disabled}
				role={disabled ? 'link' : undefined}
				tabIndex={disabled ? -1 : undefined}
			>
				{children}
			</a>
		)
	}

	return (
		<button
			type={type}
			className={buttonClassName}
			disabled={disabled}
			onClick={onClick}
		>
			{children}
		</button>
	)
}
