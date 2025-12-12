import axios from "axios";

export const getAllLeauge = async () => {
    try {
        const res =  await axios.get(
            `https://www.thesportsdb.com/api/v1/json/123/all_leagues.php`
        );
        return res.data
    } catch (e) {
        console.log(e);
    }
};

export const getTableData = async (data) => {
    try {
        const res =  await axios.get(
            `https://www.thesportsdb.com/api/v1/json/123/lookuptable.php?l=${data.leaugeId}&s=${data.season}`
        );
        return res.data
    } catch (e) {
        console.log(e);
    }
};