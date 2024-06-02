import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Container from './Container';
import { createTheme } from '@mui/material/styles';
import { ThemeProvider } from '@mui/material';

function CustomTabPanel(props) {
    const { children, value, index, ...other } = props;

    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`simple-tabpanel-${index}`}
            aria-labelledby={`simple-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box sx={{ p: 3 }}>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}


CustomTabPanel.propTypes = {
    children: PropTypes.node,
    index: PropTypes.number.isRequired,
    value: PropTypes.number.isRequired,
};

function a11yProps(index) {
    return {
        id: `simple-tab-${index}`,
        'aria-controls': `simple-tabpanel-${index}`,
    };
}

export default function TabPanelProps1() {
    const [value, setValue] = React.useState(0);

    const theme = createTheme({
        palette: {
            primary: {
                light: '#757ce8',
                main: '#3f50b5',
                dark: '#002884',
                contrastText: '#fff',
            },
            secondary: {
                light: '#EB1C24',
                main: '#EB1C24',
                dark: '#EB1C24',
                contrastText: '#EB1C24',

            },
        },
    });
    const handleChange = (event, newValue) => {
        setValue(newValue);
    };

    return (
        <ThemeProvider theme={theme}>

            <Container>
                <Box sx={{ width: '100%' }}>
                    <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                        <Tabs className='Tabs'
                            variant="scrollable"
                            scrollButtons
                            allowScrollButtonsMobile
                            value={value} textColor="secondary" indicatorColor="secondary" onChange={handleChange} aria-label="scrollable secondary tabs example">
                            <Tab label="Design" {...a11yProps(0)} />
                            <Tab label="Technology" {...a11yProps(1)} />
                            <Tab label="Sales&nbsp;&&nbsp;Marketing" {...a11yProps(2)} />
                        </Tabs>
                    </Box>
                    <CustomTabPanel value={value} index={0}>
                        <>
                            <div className="py-10 font-family-Montserrat w-full sm:w-[80%] ">
                                <p className='text-xl pb-10 sm:pb-20 '>If you possess meticulous attention to detail, relish in persistent questioning, boast speedy eating abilities, and have mastered the reverse alphabet, send in your portfolio without hesitation!</p>
                                <h1 className='text-[28px] py-5 font-bold'>Sr. UX Designer</h1>
                                <p>Join our team! We’re seeking innovative thinkers who thrive outside the box and simplify solutions effortlessly. Your mission will involve strategizing, iterating, and delivering high-quality, user-centric designs. Key responsibilities include scoping efforts, meeting deadlines, and applying strategic design thinking to solve real-world problems. We value a deep understanding of clients and users, usability, and minimalistic design.</p>
                                <h4 className='text-[19px] py-5 font-bold'>Key Requirements:</h4>
                                <p>• 5+ years of experience.<br />• Proficiency in UX methodologies.<br />• Strong communication and interpersonal skills.<br />• Mentorship abilities in design trends.<br />• Team review and spirit maintenance.<br />• Ownership and responsibility for deliverables.<br />• Independent task performance and team motivation.</p>
                                <p className='py-5'>If you meet these criteria, please send your CV to: <span className='font-bold'>careers@onecreators.in</span></p>
                            </div>
                        </>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={1}>
                        <div className="py-10 font-family-Montserrat w-full sm:w-[80%] ">
                            <div className="w-20">
                                <img loading="lazy" className='w-full' src={window.location.origin + '/Services_tailored/alphabet.png'} alt="Icon" />
                            </div>
                            <strong className='text-[20px] py-10 text-[#A0A0A0] block'>Unleashing opportunities stay tuned!</strong>
                            <p className=' text-xl text-[#A0A0A0] w-full sm:w-4/5'>Exciting opportunities ahead! No current openings, but we’re preparing for greatness. Join our innovative team, where creativity flourishes. Watch this space for updates. Your future starts here!</p>
                        </div>
                    </CustomTabPanel>
                    <CustomTabPanel value={value} index={2}>
                        <div className="py-12 font-family-Montserrat w-full sm:w-[80%] ">
                            <div className="w-20">
                                <img loading="lazy" className='w-full' src={window.location.origin + '/Services_tailored/alphabet.png'} alt="Icon" />
                            </div>
                            <strong className='text-[20px] py-10 text-[#A0A0A0] block'>Unleashing opportunities stay tuned!</strong>
                            <p className=' text-xl text-[#A0A0A0] w-full sm:w-4/5'>Exciting opportunities ahead! No current openings, but we’re preparing for greatness. Join our innovative team, where creativity flourishes. Watch this space for updates. Your future starts here!</p>
                        </div>
                    </CustomTabPanel>
                </Box>
            </Container>
        </ThemeProvider>

    );
}
