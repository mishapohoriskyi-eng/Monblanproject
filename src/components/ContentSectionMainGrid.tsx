import { useState } from "react";
import {
    Box,
    styled,
} from "@mui/material";
import like from '../assets/images/like-icon.svg';
import comment from '../assets/images/comment-icon.svg';
import { colors } from "../system/constants";

import { gridData } from "../utils/gridData";

interface ContentSectionMainGridProps {
    variant?: 'grid1' | 'grid2';
}

interface VariantProps {
    variant: 'grid1' | 'grid2';
}

const ITEMS_PER_PAGE = 2;


const ContentSectionMainGrid = ({ variant = 'grid1' }: ContentSectionMainGridProps) => {
    const [visibleItems, setVisibleItems] = useState(6);

    const handleLoadMore = () => {
        setVisibleItems((prev) => Math.min(prev + ITEMS_PER_PAGE, gridData.length));
    };

    const visibleData = gridData.slice(0, visibleItems);
    const hasMore = visibleItems < gridData.length;


    return (
        <>
            <ContentSectionMainItems variant={variant}>
                {visibleData.map((item) => (
                    <ContentSectionMainItem variant={variant} key={item.id}>
                        <ContentSectionMainItemPhoto variant={variant}>
                            <img src={item.image} alt="photo" />
                        </ContentSectionMainItemPhoto>
                        <ContentSectionMainItemSection variant={variant}>
                            <ContentSectionMainItemToday>
                                <Title>{item.title}</Title>
                                <ContentSectionMainItemList variant={variant}>
                                    <ul>
                                        <li><img src={like} alt="like" />{item.likes}</li>
                                        <li><img src={comment} alt="comment" />{item.comments}</li>
                                    </ul>
                                </ContentSectionMainItemList>
                            </ContentSectionMainItemToday>
                            <ContentSectionMainItemDate>
                                <Title>{item.date}</Title>
                                <ContentSectionMainItemList variant={variant}>
                                    <ul>
                                        <li><img src={like} alt="like" />{item.dateLikes}</li>
                                        <li><img src={comment} alt="comment" />{item.dateComments}</li>
                                    </ul>
                                </ContentSectionMainItemList>
                            </ContentSectionMainItemDate>
                            <ContentSectionMainItemUpload variant={variant}>
                                <Title>{item.uploadTitle}</Title>
                                <TitleUpload>{item.uploadDate}</TitleUpload>
                            </ContentSectionMainItemUpload>
                        </ContentSectionMainItemSection>
                    </ContentSectionMainItem>
                ))}
            </ContentSectionMainItems>
            {hasMore && (

                <LoadMoreButton
                    onClick={handleLoadMore}
                >
                    LOAD MORE
                </LoadMoreButton>

            )}
        </>
    );
};


const ContentSectionMainItems = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    padding: '0',
    display: 'flex',
    flexDirection: 'column',
    gap: variant === 'grid1' ? '10px' : '8px',
    ...(variant === 'grid2' && {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: '8px',
    }),

    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: '8px',
        }),
    },
}));

const ContentSectionMainItem = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '30px',
    background: colors.white,
    padding: '0 75px 0 0',
    ...(variant === 'grid2' && {
        width: 'calc(25% - 6px)',
        padding: '0 0 0 0',
        display: 'block',
    }),
    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            width: 'calc(50% - 4px)',
            padding: '0',
            display: 'block',
        }),
        ...(variant === 'grid2' && {
            width: 'calc(50% - 4px)',
        }),
    },
    [theme.breakpoints.down("md")]: {
        ...(variant === 'grid2' && {
            width: 'calc(50% - 4px)',
        }),
    },
}));

const ContentSectionMainItemPhoto = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    flex: '0 0 86px',
    '& img': {
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        display: 'block'
    },
    ...(variant === 'grid2' && {
        flex: '0 0 100%',
        margin: '0 0 15px 0',
    }),
    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            flex: '0 0 100%',
            margin: '0 0 15px 0',
        }),
    },
}));

const ContentSectionMainItemSection = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    boxSizing: 'border-box',
    ...(variant === 'grid2' && {
        flexWrap: 'wrap',
        padding: '0 12px 0 12px',
    }),
    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            flexWrap: 'wrap',
            padding: '0 12px 0 12px',
            flexDirection: 'row',
            alignItems: 'flex-start',
            gap: '0',
        }),
    },
}));

const ContentSectionMainItemToday = styled(Box)({
    padding: '0'
});

const Title = styled(Box)(({ theme }) => ({
    fontSize: '16px',
    lineHeight: '18px',
    fontWeight: '500',
    color: colors.black,
    padding: '0 0 10px 0',
    [theme.breakpoints.down("sm")]: {
        fontSize: '14px',
        lineHeight: '16px',
        padding: '0 0 5px 0',
    },
}));

const ContentSectionMainItemList = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    padding: '0',
    '& ul': {
        padding: '0',
        margin: '0',
        display: 'flex',
        gap: '18px',
        listStyle: 'none',
    },
    '& ul li': {
        display: 'flex',
        alignItems: 'center',
        gap: '7px',
        fontSize: '14px',
        lineHeight: '16px',
        listStyle: 'none',
    },
    ...(variant === 'grid2' && {
        '& ul': {
            flexDirection: 'column',
            alignItems: 'flex-start',
            justifyContent: 'flex-start',
            listStyle: 'none',
            display: 'block',
            width: '100%',
            padding: '0',
            margin: '0',
        },
        '& ul li': {
            display: 'flex',
            alignItems: 'center',
            gap: '7px',
            listStyle: 'none',
            width: '100%',
            padding: '0 0 5px 0',
            fontSize: '14px',
            lineHeight: '16px',
        },
    }),
    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            '& ul': {
                flexDirection: 'column',
                alignItems: 'flex-start',
                justifyContent: 'flex-start',
                listStyle: 'none',
                display: 'block',
                width: '100%',
                padding: '0',
                margin: '0',
                gap: '8px',
            },
            '& ul li': {
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                listStyle: 'none',
                width: '100%',
                padding: '0 0 5px 0',

            },
        }),
    },
}));

const ContentSectionMainItemDate = styled(Box)({
    padding: '0'
});

const ContentSectionMainItemUpload = styled(Box, {
    shouldForwardProp: (prop) => prop !== 'variant',
})<VariantProps>(({ variant, theme }) => ({
    padding: '0',
    ...(variant === 'grid2' && {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        width: '100%',
        padding: '20px 0 0 0'
    }),
    [theme.breakpoints.down("sm")]: {
        ...(variant === 'grid1' && {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
            padding: '20px 0 0 0',
        }),
    },
}));

const TitleUpload = styled(Box)(({ theme }) => ({
    fontSize: '14px',
    lineHeight: '16px',
    padding: '0 0 10px 0',
    [theme.breakpoints.down("sm")]: {
        fontSize: '12px',
        lineHeight: '14px',
        padding: '0 0 5px 0',
    },
}));

const LoadMoreButton = styled(Box)({
    color: colors.grey,
    border: `1px solid ${colors.grey}`,
    borderRadius: '20px',
    padding: '0 0',
    fontSize: '11px',
    fontWeight: 500,
    textTransform: 'uppercase',
    transition: 'all 0.3s ease',
    maxWidth: '111px',
    height: '28px',
    margin: '24px auto 0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    '&:hover': {
        backgroundColor: colors.blue,
        color: colors.white,
        borderColor: colors.blue,
    },
});



export default ContentSectionMainGrid;