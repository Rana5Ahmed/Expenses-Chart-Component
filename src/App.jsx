  import { useState,useEffect } from 'react'
  import logo from '/logo.svg'
  import { Bar } from "react-chartjs-2";
  import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    
  } from "chart.js";
  ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip);

  function App() {
      const [chartData, setChartData] = useState(null);
      const todayIndex = new Date().getDay(); 
      


  useEffect(() => {
    // I told him to try importing the data, incase success convert these json object into an array of objects and iterate on them 
      import("./data.json").then((jsonObject) => {
        const data = jsonObject.default // To convert the JSON object into an Array of objects 
        const labels = data.map((item) => item.day);
        const amounts = data.map((item) => item.amount);        
        setChartData({
          labels,
          datasets: [
          {
            data: amounts,
            hoverBackgroundColor:data.map((_, i) =>
              i === (todayIndex === 0 ? 6 : todayIndex - 1) 
               ? "hsla(186, 34%, 65%, 0.70)" 
                : 'hsla(10, 79%, 65%, 0.70)')
                ,
            backgroundColor: data.map((_, i) =>
              i === (todayIndex === 0 ? 6 : todayIndex - 1) 
               ? "hsl(186, 34%, 65%)" 
                : "hsl(10, 79%, 65%)" 
        ),
          borderRadius: 5,
          borderSkipped: false,
          maxBarThickness: 500
          }
          ]
        })})
    // eslint-disable-next-line react-hooks/exhaustive-deps
    },[]);

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    onHover: (event, chartElement) => {
    event.native.target.style.cursor = chartElement.length ? 'pointer' : 'default';
  },
    plugins: {
    legend: { display: false },
    tooltip: {
      enabled: true,
      cursor: "pointer",
      backgroundColor: 'hsl(25, 47%, 15%)',
      titleColor: '#fff',
      bodyColor: '#fff',
      caretSize: 0,
      displayColors: false, 
      padding:12,
      bodyFont: { size: 18, weight: '700', family: 'DM Sans' },  
      callbacks: {
      title: function() {
        return 0;
      },
        label: (context) => `$${context.parsed.y}`
      },

  }
    },

    scales: {
      x: {
        grid: {
          display: false,
          drawBorder: false 
        },
          ticks:
          {
            display: true,
            font: { size: 12, weight: '400', family: 'DM Sans' },
          }
          ,
          border: {
          display: false 
        },
      },
      y: {
        grid: {
          display: false,
          drawBorder: false 
        },
          ticks: {display: false}
          ,
        border: {
          display: false 
        },
      }
    }
  };
    if (!chartData) 
      return <p className='fs-1'>Loading chart...</p>;
      
    

    return (
      <>
      <div className=' main-div m-auto  p-5 d-flex flex-column'>
        <div className=" navbar d-flex justify-content-between">
          <div className='p-2 ps-4 text-light '>
            <p>My balance</p>
            <h3 className='fw-bold'>$921.48</h3>
          </div>
          <div className='p-2 pe-4'>
            <img src={logo} alt="Logo" />
          </div>
        </div>

        <div className=' analysis ps-4 pe-4'>
          <h3 className='last-days  pt-3 fw-bold'>Spending - Last 7 days</h3>
          
          {/*Bar Chart */}
          <div className='chart'>
            <Bar  data={chartData} options={options}/>
          </div>
          <hr />
          <div className='d-flex justify-content-between'>
            <div>
              <p className=' total  mb-0'>Total this month</p>
              <h1 className='fw-bold '>$478.33</h1>
            </div>
            <div className='d-flex flex-column align-items-end justify-content-end pe-2' >
              <p className='  last-days mt-2 mb-0 fw-bold'> +2.4%</p>
              <p className='total  mb-4  '>from last month</p>
            </div>
          </div>
        </div>
      </div>
      </>
    )
  }

  export default App
