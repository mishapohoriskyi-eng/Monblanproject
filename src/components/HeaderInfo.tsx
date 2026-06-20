import { colors } from "../system/constants";
import { Box, styled } from "@mui/material";
import dayjs, { Dayjs } from "dayjs";
import { DemoItem } from '@mui/x-date-pickers/internals/demo';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import calendar from '../assets/images/calendar.svg';

const HeaderInfo = () => {
    return (
        <LocalizationProvider dateAdapter={AdapterDayjs}>
            <HeaderInfoSection>
                <HeaderTop>
                    <HeaderInfoTitle>monblanproject</HeaderInfoTitle>
                    <HeaderInfoButton>Start on 17-02-2016</HeaderInfoButton>
                </HeaderTop>

                <HeaderStats>
                    <HeaderStatsItem><span>870</span> posts</HeaderStatsItem>
                    <HeaderStatsItem><span>11,787</span> followers</HeaderStatsItem>
                    <HeaderStatsItem><span>112</span> following</HeaderStatsItem>
                </HeaderStats>

                <HeaderDate>
                    <HeaderDateTitle>Date</HeaderDateTitle>
                    <HeaderDateCalendar>
                        <LocalizationProvider dateAdapter={AdapterDayjs}>
                            <HeaderDateCalendarItems>
                                <HeaderDateCalendarItem>
                                    <DemoItem>
                                        <DesktopDatePicker defaultValue={dayjs('2022-04-17')}
                                            slots={{
                                                openPickerIcon: () => <img src={calendar} alt="calendar" />,
                                            }}
                                        />
                                    </DemoItem>
                                </HeaderDateCalendarItem>
                                <HeaderDateCalendarItem>
                                    <DemoItem>
                                        <DesktopDatePicker defaultValue={dayjs('2022-04-17')}
                                            slots={{
                                                openPickerIcon: () => <img src={calendar} alt="calendar" />,
                                            }}
                                        />
                                    </DemoItem>
                                </HeaderDateCalendarItem>
                            </HeaderDateCalendarItems>
                        </LocalizationProvider>
                    </HeaderDateCalendar>
                </HeaderDate>
            </HeaderInfoSection>
        </LocalizationProvider>
    );
};

const HeaderInfoSection = styled(Box)({
    display: "flex",
    flexDirection: "column",
    gap: "15px",
});

const HeaderTop = styled(Box)({
    display: "flex",
    alignItems: "center",
    gap: "17px",
});

const HeaderInfoTitle = styled(Box)(({ theme }) => ({
    fontSize: "24px",
    lineHeight: "26px",
    fontWeight: 500,
    color: colors.black,
    fontFamily: '"Montserrat", sans-serif',
    [theme.breakpoints.down("sm")]: {
        fontSize: "17px",
        lineHeight: "20px",
    },
}));

const HeaderInfoButton = styled(Box)({
    fontSize: "13px",
    lineHeight: "15px",
    color: colors.blue,
    border: `1px solid ${colors.blue}`,
    borderRadius: colors.borderRadius,
    width: "135px",
    height: "28px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
});

const HeaderStats = styled(Box)({
    display: "flex",
    gap: "28px",
});

const HeaderStatsItem = styled(Box)({
    fontSize: "14px",
    lineHeight: "16px",
    color: colors.black,
    "& span": {
        fontWeight: 700,
    },
});

const HeaderDate = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    gap: "11px",
    [theme.breakpoints.down("sm")]: {
        alignItems: "flex-start",
    },
}));

const HeaderDateTitle = styled(Box)(({ theme }) => ({
    fontSize: "16px",
    lineHeight: "18px",
    fontWeight: 500,
    color: colors.black,
    [theme.breakpoints.down("sm")]: {
        padding: '7px 0 0 0'
    },
}));

const HeaderDateCalendar = styled(Box)({
    padding: 0,

});

const HeaderDateCalendarItems = styled(Box)(({ theme }) => ({
    display: "flex",
    alignItems: "center",
    gap: "24px",
    [theme.breakpoints.down("sm")]: {
        flexDirection: 'column',
        flexWrap: 'wrap',
        gap: '10px'
    },
}));

const HeaderDateCalendarItem = styled(Box)({
    padding: 0,
    maxWidth: '162px',

    '& .css-1fb7els-MuiPickersSectionList-root-MuiPickersInputBase-sectionsContainer-MuiPickersOutlinedInput-sectionsContainer': {
        paddingLeft: '8px',
        paddingRight: '4px',
        fontSize: '13px',
        padding: 0
    },

    '& .css-1014916-MuiPickersInputBase-root-MuiPickersOutlinedInput-root': {
        padding: '0 8px 0 8px'
    },

});


export default HeaderInfo;