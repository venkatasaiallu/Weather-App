import React from 'react';
import { Box, Typography, styled } from '@mui/material';
import { LocationOn, SettingsBrightness, Opacity, Brightness5, Brightness6, Dehaze, Cloud } from '@mui/icons-material'

const Row = styled(Typography)({
    padding: 10,
    fontSize: 20,
    letterSpacing: 2,
    '& > svg': {
        marginRight: 10
    }
});

const Error = styled(Typography)({
    color: 'red',
    margin: 50,
    padding: 20
})

const Information = ({ result }) => {

    // Optional chaining ensures we don't crash if any property is missing
    return (
        result && Object.keys(result).length > 0 ?
        <Box style={{ margin: '30px 60px' }}>
            <Row><LocationOn />Location: {result.name ?? 'N/A'}, {result.sys?.country ?? 'N/A'}</Row>
            <Row><SettingsBrightness />Temperature: {result.main?.temp ?? 'N/A'}</Row>
            <Row><Opacity />Humidity: {result.main?.humidity ?? 'N/A'}</Row>
            <Row><Brightness5 />Sun Rise: {result.sys?.sunrise ? new Date(result.sys.sunrise * 1000).toLocaleTimeString() : 'N/A'}</Row>
            <Row><Brightness6 />Sun Set: {result.sys?.sunset ? new Date(result.sys.sunset * 1000).toLocaleTimeString() : 'N/A'}</Row>
            <Row><Dehaze />Weather: {result.weather?.[0]?.main ?? 'N/A'}</Row>
            <Row><Cloud />Clouds: {result.clouds?.all ?? 'N/A'}%</Row>
        </Box>
        : <Error>Please enter the values to check weather</Error>
    )
}

export default Information;
