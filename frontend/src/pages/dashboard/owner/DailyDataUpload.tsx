import { useEffect, useMemo, useState } from "react";
import { uploadService } from "@/services/uploadService";
import { useTemples } from "@/hooks/queries/useTemples";
import { useAuth } from "@/hooks/useAuth";

export default function DailyDataUpload() {

  const { user } = useAuth();

  const [csvFile, setCsvFile] = useState<File | null>(null);

  const [loading, setLoading] = useState(false);

  const [message, setMessage] = useState("");

  const { data: temples } = useTemples(1, 100);


  const [formData, setFormData] = useState({

    temple_id: "",

    date: "",

    visitors: "",

    cars: "",

    bikes: "",

    buses: "",

    queue_time: "",

    parking_used: "",

    parking_capacity: "",

    prasad_packets: "",

    weather: "Sunny",

    temperature: "",

    rainfall: "",

    festival: false,

    special_event: false,

    holiday: false,

  });


  /*
    Filter logged in user's temples
  */

  const myTemples = useMemo(() => {

    if (!temples) return [];

    const templeList =
      Array.isArray(temples)
        ? temples
        : temples.items || [];


    const mine = templeList.filter((temple: any) => {

      if (temple.owner_id) {
        return temple.owner_id === user?.id;
      }


      if (temple.owner?.id) {
        return temple.owner.id === user?.id;
      }


      if (temple.created_by) {
        return temple.created_by === user?.id;
      }


      return false;

    });


    return mine.length > 0
      ? mine
      : templeList;


  }, [temples, user]);



  /*
    Auto select temple
  */

  useEffect(() => {

    if (
      myTemples.length === 1 &&
      !formData.temple_id
    ) {

      setFormData((prev) => ({
        ...prev,
        temple_id: String(myTemples[0].id),
      }));

    }

  }, [myTemples]);




  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement
    >
  ) => {

    const target = e.target as HTMLInputElement;

    const {
      name,
      value,
      type,
      checked,
    } = target;


    setFormData((prev) => ({
      ...prev,

      [name]:
        type === "checkbox"
          ? checked
          : value,

    }));

  };




  /*
    Add Daily Data
  */

  const handleSubmit = async (
    e: React.FormEvent
  ) => {

    e.preventDefault();


    if (!formData.temple_id) {

      setMessage(
        "❌ Please Select Temple"
      );

      return;

    }


    if (!formData.date) {

      setMessage(
        "❌ Please Select Date"
      );

      return;

    }


    if (!formData.visitors) {

      setMessage(
        "❌ Visitors Required"
      );

      return;

    }



    try {

      setLoading(true);

      setMessage("");



      await uploadService.addDailyData({

        temple_id:
          Number(formData.temple_id),


        date:
          formData.date,


        visitors:
          Number(formData.visitors),


        cars:
          Number(formData.cars || 0),


        bikes:
          Number(formData.bikes || 0),


        buses:
          Number(formData.buses || 0),


        queue_time:
          Number(formData.queue_time || 0),


        parking_used:
          Number(formData.parking_used || 0),


        parking_capacity:
          Number(formData.parking_capacity || 0),


        prasad_packets:
          Number(formData.prasad_packets || 0),


        weather:
          formData.weather,


        temperature:
          Number(formData.temperature || 0),


        rainfall:
          Number(formData.rainfall || 0),


        festival:
          formData.festival,


        special_event:
          formData.special_event,


        holiday:
          formData.holiday,


      });



      setMessage(
        "✅ Daily Data Added Successfully"
      );



      setFormData((prev) => ({

        ...prev,

        date: "",

        visitors: "",

        cars: "",

        bikes: "",

        buses: "",

        queue_time: "",

        parking_used: "",

        parking_capacity: "",

        prasad_packets: "",

        temperature: "",

        rainfall: "",

        festival: false,

        special_event: false,

        holiday: false,

      }));



    }
    catch(error){

      console.error(error);

      setMessage(
        "❌ Failed To Add Daily Data"
      );

    }
    finally{

      setLoading(false);

    }

  };



  /*
    CSV Upload
  */

  const handleCSVUpload = async () => {


    if(!csvFile){

      setMessage(
        "❌ Please select CSV file"
      );

      return;

    }



    try{

      setLoading(true);

      setMessage("");



      await uploadService.uploadDailyCSV(
        csvFile
      );



      setMessage(
        "✅ CSV Uploaded Successfully"
      );


      setCsvFile(null);


    }
    catch(error){

      console.error(error);

      setMessage(
        "❌ CSV Upload Failed"
      );

    }
    finally{

      setLoading(false);

    }

  };



  const downloadTemplate = () => {

    uploadService.downloadTemplate();

  };
    return (
    <div className="p-6">

      <h1 className="text-3xl font-bold mb-6">
        Temple Daily Data Upload
      </h1>


      {message && (
        <div className="mb-5 rounded-lg bg-blue-50 border p-4">
          {message}
        </div>
      )}



      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-white shadow-lg rounded-xl p-6"
      >


        <div>
          <label className="block font-semibold mb-2">
            Temple
          </label>

          <select
            name="temple_id"
            value={formData.temple_id}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          >

            <option value="">
              Select Temple
            </option>


            {myTemples.map((temple:any)=>(
              <option
                key={temple.id}
                value={temple.id}
              >
                {temple.temple_name}
              </option>
            ))}


          </select>

        </div>




        <div>
          <label className="block font-semibold mb-2">
            Date
          </label>

          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="w-full rounded-lg border p-3"
          />

        </div>



        {[
          ["visitors","Visitors"],
          ["cars","Cars"],
          ["bikes","Bikes"],
          ["buses","Buses"],
          ["queue_time","Queue Time (Minutes)"],
          ["parking_used","Parking Used"],
          ["parking_capacity","Parking Capacity"],
          ["prasad_packets","Prasad Packets"],
          ["temperature","Temperature °C"],
          ["rainfall","Rainfall mm"],

        ].map(([name,label])=>(

          <div key={name}>

            <label className="block font-semibold mb-2">
              {label}
            </label>

            <input

              type="number"

              name={name}

              value={(formData as any)[name]}

              onChange={handleChange}

              className="w-full rounded-lg border p-3"

            />

          </div>

        ))}





        <div>

          <label className="block font-semibold mb-2">
            Weather
          </label>


          <select

            name="weather"

            value={formData.weather}

            onChange={handleChange}

            className="w-full rounded-lg border p-3"

          >

            <option>Sunny</option>
            <option>Cloudy</option>
            <option>Rainy</option>
            <option>Storm</option>
            <option>Foggy</option>


          </select>


        </div>






        {[
          ["festival","Festival"],
          ["special_event","Special Event"],
          ["holiday","Holiday"],

        ].map(([name,label])=>(

          <div key={name}>

            <label className="block font-semibold mb-2">
              {label}
            </label>


            <select

              name={name}

              value={
                String(
                  (formData as any)[name]
                )
              }

              onChange={(e)=>

                setFormData({

                  ...formData,

                  [name]:
                    e.target.value==="true"

                })

              }

              className="w-full rounded-lg border p-3"

            >

              <option value="false">
                No
              </option>


              <option value="true">
                Yes
              </option>


            </select>


          </div>


        ))}






        <div className="md:col-span-2">

          <button

            disabled={loading}

            className="w-full bg-blue-600 text-white rounded-lg p-3 font-semibold hover:bg-blue-700"

          >

            {
              loading
              ?
              "Saving..."
              :
              "Add Daily Data"
            }


          </button>


        </div>



      </form>







      <div className="mt-10 bg-white shadow-lg rounded-xl p-6">


        <h2 className="text-2xl font-bold mb-3">
          Upload Historical CSV
        </h2>


        <p className="text-gray-500 mb-5">

          Upload previous crowd and parking records for AI prediction.

        </p>




        <div className="flex flex-col md:flex-row gap-4">


          <input

            type="file"

            accept=".csv"

            onChange={(e)=>

              setCsvFile(
                e.target.files
                ?
                e.target.files[0]
                :
                null
              )

            }

            className="border rounded-lg p-3 flex-1"

          />



          <button

            onClick={handleCSVUpload}

            disabled={loading}

            className="bg-green-600 text-white px-6 py-3 rounded-lg"

          >

            Upload CSV

          </button>





          <button

            onClick={downloadTemplate}

            className="bg-gray-800 text-white px-6 py-3 rounded-lg"

          >

            Download Template

          </button>



        </div>



      </div>







      <div className="mt-10 bg-blue-50 border rounded-xl p-6">


        <h2 className="font-bold text-xl mb-3">
          Instructions
        </h2>


        <ul className="list-disc pl-6 space-y-2">

          <li>
            Add one record every day.
          </li>


          <li>
            Use correct visitor and parking numbers.
          </li>


          <li>
            Upload historical CSV for better AI prediction.
          </li>


          <li>
            AI will use this data for crowd forecasting.
          </li>


        </ul>


      </div>


    </div>
  );

}