import "material-symbols/rounded.css"
import clsx from "clsx";

interface Props extends React.HTMLAttributes<HTMLSpanElement> {
    name: string;
    size?: 20 | 24 | 40 | 48;
    weight?: number;
    fill?: 0 | 1;
    grade?: number;
    className?: string; // Allow custom classes like text color
}

export function Icon({
    name,
    size = 24,
    weight = 400,
    fill = 0,
    grade = 0,
    className,
    ...props
}: Props) {
    return (
        <span
            className={clsx("material-symbols-rounded select-none", className)}
            style={
                {
                    fontVariationSettings: `'FILL' ${fill}, 'wght' ${weight}, 'GRAD' ${grade}, 'opsz' ${size}`,
                    fontSize: size,
                    width: size,
                    height: size,
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    overflow: "hidden",
                } as React.CSSProperties
            }
            {...props}
        >
            {name}
        </span>
    );
}