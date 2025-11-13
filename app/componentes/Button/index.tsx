import Link from "next/link";

type Props = {
    textBtn: string;
    link: string;
    variant?: "primary" | "secondary"

}

export default function Button({ textBtn, link, variant = "primary" }: Props) {

    return (
        <Link href={link} className={`${variant === "primary" ? "bg-bgBtnPrimary " : "bg-bgBtnSecondary border border-1-borderBtnSecondary"}
            inline-block w-full py-2 px-4 rounded-full text-sm cursor-pointer mb-12 focus:outline-none focus:shadow-outline text-center`}>
            {textBtn}
        </Link>
    );
}
