/** @type {import('tailwindcss').Config} **/
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    container:{
      padding:{
        DEFAULT:'15px',
      },
    },
    screens: {
      sm:'640px',
      md:'768px',
      lg:'960px',
      xl:'1200px',
    },
    fontFamily:{
      primary:'DM serif Display',
      secondary:'Jost',
    },
    backgroundImage:{
      src:'url(https://cdn.mos.cms.futurecdn.net/fSMXYZ3tGXsnF7zy22RxGj.jpg)',
      // src:'url(/src/interior.jpg)'
    },
    extend:{
      colors:{
        primary:{
          DEFAULT:'#292f36',
          hover:'#343e4a'
        },
        secondary:'#4d5053',
        accent:{
          DEFAULT:'#cda274',
          secondary:'#f4f0ec',
          hover:'#b88c5d',
        },
      },
    },
  },
  plugins: [],
};

