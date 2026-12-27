import type { ReactNode } from "react";

export function PageHeading(props: {
	title: ReactNode;
	subtitle?: ReactNode;
	back?: ReactNode;
}) {
	const { title, subtitle, back } = props;
	return (
		<>
			{back}
			<h1 className="text-[24px] sm:text-[27px] font-bold tracking-[-0.01em] leading-[1.1] text-[#28354C] m-0">
				{title}
			</h1>
			{subtitle && <p className="text-[15px] text-[#5C6678] m-0">{subtitle}</p>}
		</>
	);
}

export function BackLink(props: { href: string; children: ReactNode }) {
	return (
		<a
			href={props.href}
			className="text-blue-700 text-[14.5px] font-semibold no-underline hover:underline w-fit"
		>
			<span aria-hidden="true">← </span>
			{props.children}
		</a>
	);
}
