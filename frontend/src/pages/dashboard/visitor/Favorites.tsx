import { Link } from "react-router-dom";

export default function Favorites() {
  return (
    <div className="space-y-6 p-6">

      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold">
          Welcome Visitor 👋
        </h1>

        <p className="text-gray-500">
          AI Temple Visitor Dashboard
        </p>
      </div>

      {/* Cards */}

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

        <div className="rounded-lg border p-5 shadow">
          <h3 className="font-semibold">Favorite Temples</h3>
          <p className="text-3xl mt-2">5</p>
        </div>

        <div className="rounded-lg border p-5 shadow">
          <h3 className="font-semibold">Nearby Temples</h3>
          <p className="text-3xl mt-2">12</p>
        </div>

        <div className="rounded-lg border p-5 shadow">
          <h3 className="font-semibold">Visited</h3>
          <p className="text-3xl mt-2">8</p>
        </div>

        <div className="rounded-lg border p-5 shadow">
          <h3 className="font-semibold">Upcoming Festivals</h3>
          <p className="text-3xl mt-2">3</p>
        </div>

      </div>

      {/* AI Recommendation */}

      <div className="rounded-lg border bg-green-50 p-5 shadow">

        <h2 className="text-xl font-bold mb-3">
          🤖 AI Recommendation
        </h2>

        <p className="text-lg font-semibold">
          Shri Khandeshwar Temple
        </p>

        <ul className="list-disc ml-6 mt-3 space-y-1">
          <li>Low Crowd</li>
          <li>Parking Available</li>
          <li>Sunny Weather</li>
          <li>Travel Time : 12 Minutes</li>
        </ul>

      </div>

      {/* Crowd */}

      <div className="rounded-lg border p-5 shadow">

        <h2 className="text-xl font-bold mb-4">
          Live Crowd Status
        </h2>

        <div className="space-y-3">

          <div>
            <p>Ram Mandir</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-red-500 h-3 rounded-full w-[90%]"></div>
            </div>
          </div>

          <div>
            <p>Khandeshwar Temple</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-green-500 h-3 rounded-full w-[40%]"></div>
            </div>
          </div>

          <div>
            <p>Siddhivinayak</p>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div className="bg-yellow-500 h-3 rounded-full w-[65%]"></div>
            </div>
          </div>

        </div>

      </div>

      {/* Weather */}

      <div className="rounded-lg border bg-blue-50 p-5 shadow">

        <h2 className="text-xl font-bold">
          Today's Weather
        </h2>

        <h1 className="text-5xl mt-3">
          ☀️
        </h1>

        <p className="text-2xl font-bold">
          32°C
        </p>

        <p>Perfect day for temple visit.</p>

      </div>

      {/* AI Alerts */}

      <div className="rounded-lg border bg-red-50 p-5 shadow">

        <h2 className="text-xl font-bold mb-3">
          AI Alerts
        </h2>

        <ul className="space-y-2">

          <li>⚠ Heavy Crowd at Ram Mandir</li>

          <li>⚠ Rain Expected after 5 PM</li>

          <li>⚠ Parking Almost Full at Siddhivinayak</li>

        </ul>

      </div>

      {/* Favorites */}

      <div className="rounded-lg border p-5 shadow">

        <h2 className="text-xl font-bold mb-4">
          ❤️ Favorite Temples
        </h2>

        <div className="space-y-3">

          <div className="border rounded-lg p-3">
            Ram Mandir
            <br />
            Ayodhya
          </div>

          <div className="border rounded-lg p-3">
            Shri Khandeshwar Temple
            <br />
            Maharashtra
          </div>

          <div className="border rounded-lg p-3">
            Siddhivinayak Temple
            <br />
            Mumbai
          </div>

        </div>

      </div>

    </div>
  );
}