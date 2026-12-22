import { Chip } from "@mui/material";

interface ChipData {
    title: string;
    key: string;
}

interface Props {
    chipData: ChipData;
    selected?: boolean;
    handleClick: (key: string) => void;
}

export const CustomChip = ({ chipData, handleClick, selected = false }: Props) => {
    const { title, key } = chipData;
    return (
        <Chip label={title} onClick={() => handleClick(key)} variant={selected ? "filled" : "outlined"} clickable={!selected} color="info" />
    )
}
