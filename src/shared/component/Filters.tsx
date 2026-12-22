import { Paper, styled } from "@mui/material";
import { CustomChip } from "./CustomChip";

interface ChipProp {
    title: string;
    key: string;
}

interface Props {
    chipData: ChipProp[];
    selectedChip: string
    handleClick: (title: string) => void;
}

const ListItem = styled('li')(({ theme }) => ({
    margin: theme.spacing(0.5)
}));

export const Filters = ({ chipData, selectedChip, handleClick }: Props) => {
    return (
        <Paper sx={{
            display: "flex",
            justifyContent: 'center',
            flexWrap: 'wrap',
            listStyle: 'none',
            backgroundColor: 'transparent',
            p: 0.5,
            m: 0
        }}
            elevation={0}
            component="ul">
            {
                chipData.map((data) => (
                    <ListItem key={data.title}>
                        <CustomChip handleClick={(value) => handleClick(value)} chipData={data} selected={selectedChip === data.key} />
                    </ListItem>
                ))
            }

        </Paper>
    )
}
