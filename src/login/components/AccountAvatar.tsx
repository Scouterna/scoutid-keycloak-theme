export function initialsOf(name: string): string {
	const parts = name.trim().split(/\s+/).filter(Boolean);
	if (parts.length === 0) return "?";
	const first = parts[0][0];
	const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
	return (first + last).toUpperCase();
}

export function AccountAvatar(props: { name: string; muted?: boolean }) {
	const { name, muted } = props;
	return (
		<span
			aria-hidden="true"
			className={`shrink-0 w-9 h-9 rounded-full flex items-center justify-center text-[13.5px] font-bold ${
				muted ? "bg-[#E7EAF0] text-[#5C6678]" : "bg-blue-100 text-blue-700"
			}`}
		>
			{initialsOf(name)}
		</span>
	);
}
