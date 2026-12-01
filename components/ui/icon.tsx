import {
	Sparkles,
	MessageCircle,
	Compass,
	Leaf,
	Gem,
	Users,
	Heart,
	Flower2,
	Mic,
	Crown,
	Map,
	MapPin,
	type LucideIcon,
} from "lucide-react";
import type { IconName } from "@/data/services";

const map: Record<IconName, LucideIcon> = {
	sparkles: Sparkles,
	message: MessageCircle,
	compass: Compass,
	leaf: Leaf,
	gem: Gem,
	users: Users,
	heart: Heart,
	flower: Flower2,
	mic: Mic,
	crown: Crown,
	map: Map,
	"map-pin": MapPin,
};

export function Icon({
	name,
	className,
	strokeWidth = 1.4,
}: {
	name: IconName;
	className?: string;
	strokeWidth?: number;
}) {
	const Cmp = map[name] ?? Sparkles;
	return (
		<Cmp className={className} strokeWidth={strokeWidth} aria-hidden="true" />
	);
}
