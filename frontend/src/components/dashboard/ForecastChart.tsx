import { useEffect, useState } from "react";
import axios from "axios";

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend,
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Tooltip,
    Legend
);

export default function ForecastChart() {

    const [forecast,setForecast]=useState<any[]>([]);

    useEffect(()=>{

        axios
        .get("http://127.0.0.1:8000/api/v1/daily-forecast/")
        .then((res)=>{

            setForecast(res.data);

        });

    },[]);

    const data={

        labels:forecast.map((x)=>x.date),

        datasets:[

            {

                label:"Predicted Crowd",

                data:forecast.map((x)=>x.predicted_crowd),

                borderWidth:3,

                tension:0.3,

            },

        ],

    };

    return(

        <div className="bg-white rounded-xl shadow p-5">

            <Line data={data}/>

        </div>

    );

}