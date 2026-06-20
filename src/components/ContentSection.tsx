import { useState } from "react";
import {
    Box,
    styled,
} from "@mui/material";
import ContentSectionMainGrid from "../components/ContentSectionMainGrid"

interface IconGridProps {
    isActive: boolean;
}

const ContentSection = () => {
    const [activeGrid, setActiveGrid] = useState<'grid1' | 'grid2'>('grid1');

    return (
        <ContentSectionthumb>
            <ContentSectionMain>
                <ContentSectionMainIcons>
                    <ContentSectionMainIconsGrid
                        isActive={activeGrid === 'grid1'}
                        onClick={() => setActiveGrid('grid1')}
                    >
                        <svg width="22" height="22" viewBox="0 0 22 22" xmlns="http://www.w3.org/2000/svg">
                            <rect width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="8" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="16" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect y="8" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect y="16" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="8" y="8" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="8" y="16" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="16" y="8" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="16" y="16" width="6" height="6" fill={activeGrid === 'grid1' ? '#3D8EDA' : '#C8C8C8'} />
                        </svg>
                    </ContentSectionMainIconsGrid>

                    <ContentSectionMainIconsGrid
                        isActive={activeGrid === 'grid2'}
                        onClick={() => setActiveGrid('grid2')}
                    >
                        <svg width="24" height="22" viewBox="0 0 24 22" xmlns="http://www.w3.org/2000/svg">
                            <rect width="6" height="6" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect y="8" width="6" height="6" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect y="16" width="6" height="6" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="9" y="10" width="15" height="2" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="9" y="18" width="15" height="2" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                            <rect x="9" y="2" width="15" height="2" fill={activeGrid === 'grid2' ? '#3D8EDA' : '#C8C8C8'} />
                        </svg>
                    </ContentSectionMainIconsGrid>
                </ContentSectionMainIcons>

                {activeGrid === 'grid1' && <ContentSectionMainGrid variant="grid1" />}
                {activeGrid === 'grid2' && <ContentSectionMainGrid variant="grid2" />}
            </ContentSectionMain>
        </ContentSectionthumb>
    )
}

const ContentSectionthumb = styled(Box)({
    background: 'linear-gradient(180deg, #f0f0f0 0%, #ffffff 100%)',
});

const ContentSectionMain = styled(Box)({
    padding: "0 15px 0 15px",
    margin: '0 auto',
    maxWidth: "866px",
    position: 'relative',
    zIndex: 10
});

const ContentSectionMainIcons = styled(Box)({
    padding: "18px 0 23px 0",
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: '21px'
});

const ContentSectionMainIconsGrid = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'isActive',
})<IconGridProps>(({ isActive }) => ({
    padding: "0",
    cursor: 'pointer',
    opacity: isActive ? 1 : 0.5,
    transition: 'all 0.3s ease',
    '&:hover': {
        opacity: 1,
    },
    '& svg, & svg path': {
        transition: 'all 0.3s ease',
        ...(isActive && {
            fill: '#3D8EDA',
        }),
    },
}));

export default ContentSection;