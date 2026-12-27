import type { ReactNode } from "react";

type Props = {
	id?: string;
	variant?: "primary" | "outlined" | "text" | "danger";
	size?: "small" | "base" | "large";
	/** Form field name/value sent when this button submits the form. */
	name?: string;
	value?: string;
	type?: "submit" | "button";
	disabled?: boolean;
	fullWidth?: boolean;
	ariaLabel?: string;
	onClick?: () => void;
	children: ReactNode;
};

const variants = {
	primary:
		"border-transparent bg-(--color-background-brand-base) text-(--color-text-brand-inverse) hover:bg-(--color-background-brand-hovered) active:bg-(--color-background-brand-pressed)",
	outlined:
		"bg-transparent border-(--color-background-brand-subtle-base) text-(--color-text-brand-base) hover:bg-(--color-background-brand-subtle-hovered) active:bg-(--color-background-brand-subtle-pressed)",
	text: "border-transparent bg-transparent text-(--color-text-brand-base) hover:bg-(--color-background-brand-subtle-hovered) active:bg-(--color-background-brand-subtle-pressed)",
	danger:
		"border-transparent bg-transparent text-(--color-text-danger-base) hover:bg-(--color-background-danger-base)",
};

const sizes = {
	small: "h-9 px-3 text-[14.5px]",
	base: "h-11 px-4 text-[15px]",
	large: "h-14 px-5 text-[17px]",
};

/**
 * Native button styled like <ScoutButton>. ScoutButton cannot send a
 * name/value pair with the form, which the multi-account forms need
 * (`action=...`, `selectedAccount=...`).
 */
export function ActionButton(props: Props) {
	const {
		variant = "outlined",
		size = "base",
		id,
		name,
		value,
		type = "submit",
		disabled,
		fullWidth,
		ariaLabel,
		onClick,
		children,
	} = props;
	return (
		<button
			id={id}
			type={type}
			name={name}
			value={value}
			disabled={disabled}
			aria-label={ariaLabel}
			onClick={onClick}
			className={[
				"inline-flex items-center justify-center gap-2 rounded-[0.875rem] border cursor-pointer font-[inherit] no-underline box-border",
				"focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--color-background-brand-base)",
				"disabled:opacity-75 disabled:cursor-not-allowed",
				sizes[size],
				fullWidth ? "w-full" : "",
				variants[variant],
			].join(" ")}
		>
			{children}
		</button>
	);
}
