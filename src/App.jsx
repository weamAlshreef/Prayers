import { useEffect , useState} from "react"
import Prayers from "./components/Prayers"

function App() {

  const [PrayerTimes , setPrayerTimes] = useState({})
  const [dateTime , setDateTime] = useState("")
  const [city , setCity] = useState("Cairo")

  const cities =[
    {name:"القاهره",value:"Cairo"},
    {name:"الاسكندريه",value:"Alexandria"},
    {name:"المنصوره",value:"Mansoura"},
    {name:"اسوان",value:"Aswan"},
    {name:"بورسعيد",value:"PortSaid"},
    {name:"الجيزه",value:"Giza"},
  ]

  useEffect(() => {
    const fetchPrayerTimes = async () =>{
      try{
        const response = await fetch(
          `https://api.aladhan.com/v1/timingsByCity/03-09-2024?city=Eg&country=${city}`
        )
        const data_Prayer = await response.json()

        setPrayerTimes(data_Prayer.data.timings)
        setDateTime(data_Prayer.data.date.gregorian.date)

        console.log(data_Prayer.data.date.gregorian.date);

      }catch(error){
        console.log(error)
      }
    }

    fetchPrayerTimes()
  }, [city])


  const formateTime = (time) => {
    if(!time){
      return "00:00";
    }
    let [hours , minutes] = time.split(":").map(Number)
    const perd = hours >= 12 ? "PM" : "AM";
    hours = hours % 12 || 12;
    return `${hours}:${minutes < 10 ? `0${minutes}` : minutes} ${perd}`
  }

  return (
    <section>
      <div className="container">
        
        <div className="top-sec">
          <div className="city">
            <h3>المدينه</h3>

            <select name="" id="" onChange={(e) => setCity(
              e.target.value
            )}>
              {cities.map((city_Obj) => (
                <option key={city_Obj.value} value={city_Obj.value}>
                  {city_Obj.name}
                </option>
              ))}
            </select>
          </div>

          <div className="date">
            <h3>التاريخ</h3>
            <h4>{dateTime}</h4>
          </div>
        </div>

        <Prayers name="الفجر" time={formateTime(PrayerTimes.Fajr)}/>
        <Prayers name="الظهر" time={formateTime(PrayerTimes.Dhuhr)}/>
        <Prayers name="العصر" time={formateTime(PrayerTimes.Asr)}/>
        <Prayers name="المغرب" time={formateTime(PrayerTimes.Maghrib)}/>
        <Prayers name="العشاء" time={formateTime(PrayerTimes.Isha)}/>

      </div>
    </section>
  )
}

export default App;
