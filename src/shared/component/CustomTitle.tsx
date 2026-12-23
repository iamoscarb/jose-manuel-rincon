interface Props {
    title: string;
}

export const CustomTitle = ({ title }: Props) => {
    return (
        <h1 className="bricolage-grotesque-font text-[#F2F2F2] pb-3 text-center md:text-left text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] wrap-break-word">{title}</h1>
    )
}
